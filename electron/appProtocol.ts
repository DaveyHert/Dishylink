// The app:// protocol is how the packaged renderer reaches the network without an
// open port. The window loads app://bundle/, so its relative fetches (/dishy,
// /router, /celestrak, and later /api, /cloud) arrive here in the trusted main
// process — where there is no CORS to satisfy and the dish's Referer guard can be
// sidestepped by simply not sending one. Everything else is served as a static
// file from the built renderer. Only this app can originate app:// requests, so
// nothing else on the machine can reach the dish or the cloud session through it.

import { protocol, net } from "electron";
import { readFile } from "node:fs/promises";
import { networkInterfaces } from "node:os";
import { join, extname, normalize, sep } from "node:path";
import { dialRouter } from "../core/routerDial";
import { createRouterOrigins } from "../core/routerEndpoint";
import { dishOriginFrom } from "../core/dishEndpoint";
import { preferences } from "./preferences";
import { recordProxiedLanBytes } from "./collector";

const SCHEME = "app";
const HOST = "bundle";

// The dish and the Starlink router speak grpc-web on their LAN IPs; CelesTrak
// publishes the Starlink ephemerides but sends no CORS headers, so it too must be
// fetched from here rather than the renderer.
const CELESTRAK_ORIGIN = "https://celestrak.org";

/** For pointing a build at a stand-in. */
const DISH_ORIGIN_OVERRIDE = process.env.DISH_ORIGIN ?? null;

/** Read per request: the setting can change while this process runs. */
function dishOrigin(): string {
  return DISH_ORIGIN_OVERRIDE ?? dishOriginFrom(preferences().dishAddress);
}

/** Pins the router to one origin and turns the fallback off — for pointing a
 *  build at a stand-in. Unset, the router is found by core/routerEndpoint. */
const ROUTER_ORIGIN_OVERRIDE = process.env.ROUTER_ORIGIN ?? null;

/** This host's own IPv6 addresses, which is where the router's are derived from.
 *  Read per call rather than once: a laptop that joins a different network gets
 *  a different prefix, and a value cached at startup would outlive its network. */
const routerOrigins = createRouterOrigins(
  () =>
    Object.values(networkInterfaces())
      .flat()
      .filter((entry) => entry && entry.family === "IPv6" && !entry.internal)
      .map((entry) => entry!.address),
  () => preferences().routerAddress,
  dialRouter,
);

const CONTENT_TYPES: Record<string, string> = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".wasm": "application/wasm",
};

/**
 * Declare app:// before the app is ready — it must be a standard, secure origin so
 * the renderer treats it like https: fetch works, workers load, and storage
 * persists. Called once, synchronously, at startup.
 */
export function registerAppProtocolScheme(): void {
  protocol.registerSchemesAsPrivileged([
    {
      scheme: SCHEME,
      privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true },
    },
  ]);
}

/** The URL the window loads to run the built renderer over this protocol. */
export const APP_ENTRY_URL = `${SCHEME}://${HOST}/index.html`;

/**
 * How long a dish or router call may run, all of its addresses together. The window's
 * own deadlines stop at the app:// boundary: without one here, a silent device holds
 * each call for the OS connect timeout (~75s), Chromium runs six at a time per host,
 * and polls queue up in memory faster than they fail.
 */
const DEVICE_TIMEOUT_MS = 10_000;

/**
 * Forward a renderer request to a LAN or web origin from the main process. The
 * dish returns an empty 200 to any request carrying a Referer/Origin it does not
 * recognize, so those are dropped rather than forwarded; the host header is left to
 * net.fetch to set for the real target.
 */
async function forwardable(request: Request): Promise<RequestInit> {
  const headers = new Headers(request.headers);
  headers.delete("referer");
  headers.delete("origin");
  headers.delete("host");
  const hasBody = request.method !== "GET" && request.method !== "HEAD";
  return {
    method: request.method,
    headers,
    // Captured as bytes, not left as the request's stream, so it can be sent
    // more than once — a body may only be read once, and the router below may
    // have to send the same call to a second address.
    body: hasBody ? await request.arrayBuffer() : undefined,
  };
}

async function chargingLanBytes(
  targetUrl: () => string,
  requestInit: RequestInit,
  send: () => Promise<Response>,
): Promise<Response> {
  const response = await send();
  const sentBytes =
    (requestInit.body instanceof ArrayBuffer ? requestInit.body.byteLength : 0) +
    headerBytes(new Headers(requestInit.headers)) +
    targetUrl().length;
  void response
    .clone()
    .arrayBuffer()
    .then((body) =>
      recordProxiedLanBytes({
        receivedBytes: body.byteLength + headerBytes(response.headers),
        sentBytes,
      }),
    )
    .catch(() => {});
  return response;
}

function headerBytes(headers: Headers): number {
  let total = 0;
  headers.forEach((value, name) => {
    total += name.length + value.length + 4;
  });
  return total;
}

/** `chargeToRecorder` only for the dish and router. CelesTrak shares this helper
 *  and goes out over the dish, so charging it would erase real usage. */
async function proxy(
  request: Request,
  targetUrl: string,
  chargeToRecorder = false,
): Promise<Response> {
  const init = await forwardable(request);
  if (!chargeToRecorder) return net.fetch(targetUrl, init);
  init.signal = AbortSignal.timeout(DEVICE_TIMEOUT_MS);
  return chargingLanBytes(
    () => targetUrl,
    init,
    () => net.fetch(targetUrl, init),
  );
}

/**
 * Forward to the router, which unlike the dish has an address another router can
 * take: at IPv4 or one of the IPv6 addresses derived from this host's own
 * prefixes, whichever is listening. An HTTP error is the router answering, and is
 * returned as-is.
 */
async function proxyRouter(request: Request, path: string): Promise<Response> {
  const init = await forwardable(request);
  if (ROUTER_ORIGIN_OVERRIDE) {
    init.signal = AbortSignal.timeout(DEVICE_TIMEOUT_MS);
    return chargingLanBytes(
      () => ROUTER_ORIGIN_OVERRIDE + path,
      init,
      () => net.fetch(ROUTER_ORIGIN_OVERRIDE + path, init),
    );
  }
  // run() picks the origin, so the one it went to is read back.
  let reachedUrl = path;
  return chargingLanBytes(
    () => reachedUrl,
    init,
    () =>
      routerOrigins.run((origin, timeoutMs) => {
        reachedUrl = origin + path;
        return net.fetch(reachedUrl, { ...init, signal: AbortSignal.timeout(timeoutMs) });
      }, DEVICE_TIMEOUT_MS),
  );
}

/**
 * Serve a file from the built renderer. Unknown paths fall back to index.html so a
 * client-side route resolves to the app rather than a 404. `normalize` plus the
 * root-prefix check keeps a crafted `..` path from escaping the bundle.
 */
async function serveStatic(rendererRoot: string, pathname: string): Promise<Response> {
  const requested = pathname === "/" ? "/index.html" : pathname;
  const resolved = normalize(join(rendererRoot, requested));
  const withinBundle = resolved === rendererRoot || resolved.startsWith(rendererRoot + sep);
  const filePath = withinBundle ? resolved : join(rendererRoot, "index.html");
  try {
    const body = await readFile(filePath);
    const type = CONTENT_TYPES[extname(filePath)] ?? "application/octet-stream";
    return new Response(body, { headers: { "content-type": type } });
  } catch {
    // A missing asset is a real 404; a missing route falls through to the app.
    if (extname(filePath)) return new Response("Not found", { status: 404 });
    return serveStatic(rendererRoot, "/index.html");
  }
}

/**
 * Route every app:// request: the transport prefixes go out to the network from
 * here, everything else is a file from the built renderer at `rendererRoot`.
 * Registered once, after the app is ready.
 */
export function handleAppProtocol(
  rendererRoot: string,
  apiHandler: (request: Request) => Promise<Response>,
  cloudHandler: (request: Request) => Promise<Response>,
): void {
  protocol.handle(SCHEME, (request) => {
    const url = new URL(request.url);
    const { pathname, search } = url;

    if (pathname.startsWith("/dishy/")) {
      return proxy(request, dishOrigin() + pathname.slice("/dishy".length) + search, true);
    }
    if (pathname.startsWith("/router/")) {
      return proxyRouter(request, pathname.slice("/router".length) + search);
    }
    if (pathname.startsWith("/celestrak/")) {
      return proxy(request, CELESTRAK_ORIGIN + pathname.slice("/celestrak".length) + search);
    }
    // The collector and the cloud client both run in this process and answer here.
    if (pathname.startsWith("/api/")) {
      return apiHandler(request);
    }
    if (pathname.startsWith("/cloud/")) {
      return cloudHandler(request);
    }

    return serveStatic(rendererRoot, pathname);
  });
}
