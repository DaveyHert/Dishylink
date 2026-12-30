// Dev-only binding for the cloud account feature.
//
// The browser cannot call starlink.com directly (CORS: ACAO is starlink.com-only;
// the session cookies are HttpOnly/SameSite so JS can't attach them). In the
// shipping products this transport lives in Electron main / the extension's
// background worker; in dev it lives here, as a Vite middleware. The request logic
// is the host-agnostic createCloudHandler; this file only wires it to a file cookie
// store and exposes the /cloud/* routes the UI reads.

import { chmodSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import type { Plugin } from "vite";
import type { IncomingMessage, ServerResponse } from "node:http";
import { createCloudHandler } from "../cloud/starlinkCloudHandler.ts";
import { forgetAllHosts, resilientFetch } from "../cloud/resilientFetch.ts";
import { CollectorBusyError } from "../collector/collectorLock.mts";
import { DishClient, ROUTER_LAN_HANDLE_URL } from "../core/dishClient.ts";
import type { DishConfigJson } from "../core/dishClient.ts";
import { dishHandleUrlFrom } from "../core/dishEndpoint.ts";
import { prepareDishConfigUpdate } from "../core/dishConfigUpdate.ts";
import {
  buildRouterConfigRequest,
  readRouterConfigContext,
  readRouterWifiConfig,
  type RouterConfigUpdate,
} from "../core/routerConfigUpdate.ts";
import { prepareRouterClientUpdate, readRouterClients } from "../core/routerClientUpdate.ts";
import type { RouterClientUpdate } from "../core/routerClientUpdate.ts";
import { localNetworkIdentity, type HostNetworkIdentity } from "../core/hostNetworkIdentity.ts";
import { readDevDishAddress } from "../collector/devDishAddress.mts";

export interface FileCloudHandlerOptions {
  cookieFile?: string;
  identity?: () => HostNetworkIdentity;
  protosetPath?: string;
  /** Where the dish is, resolved per call. Unset uses its firmware default. */
  dishHandleUrl?: () => string;
}

/** null, never "", so every reader agrees on what "no session" looks like. */
export function cookieStore(cookieFile: string) {
  try {
    chmodSync(cookieFile, 0o600);
  } catch {
    /* no session stored yet */
  }
  return {
    readCookie(): string | null {
      try {
        return readFileSync(cookieFile, "utf8").trim() || null;
      } catch {
        return null;
      }
    },
    writeCookie(cookie: string): void {
      writeFileSync(cookieFile, cookie, { encoding: "utf8", mode: 0o600 });
      chmodSync(cookieFile, 0o600);
    },
    clearCookie(): void {
      try {
        rmSync(cookieFile);
      } catch {
        /* already gone */
      }
    },
  };
}

function sendJson(res: ServerResponse, status: number, payload: unknown) {
  res.statusCode = status;
  res.setHeader("content-type", "application/json");
  res.end(JSON.stringify(payload));
}

const MAX_JSON_BODY_BYTES = 1024 * 1024;

// A text/plain POST is a CORS simple request: no preflight, so a page on any site
// lands the write without ever reading the reply. Loopback binding is no defence,
// the request comes from a browser on this machine.
function isLocalOrigin(origin?: string): boolean {
  if (!origin) return true;
  try {
    const { hostname } = new URL(origin);
    const bare = hostname.replace(/^\[|\]$/g, "");
    return bare === "localhost" || bare === "127.0.0.1" || bare === "::1";
  } catch {
    return false;
  }
}

function readBody(req: IncomingMessage, maxBytes = MAX_JSON_BODY_BYTES): Promise<string> {
  return new Promise((resolveBody, reject) => {
    let data = "";
    let totalBytes = 0;
    let rejected = false;
    req.on("data", (chunk: Buffer | string) => {
      if (rejected) return;
      const size = typeof chunk === "string" ? Buffer.byteLength(chunk) : chunk.length;
      totalBytes += size;
      if (totalBytes > maxBytes) {
        rejected = true;
        reject(new Error("request body too large"));
        return;
      }
      data += typeof chunk === "string" ? chunk : chunk.toString("utf8");
    });
    req.on("end", () => {
      if (!rejected) resolveBody(data);
    });
    req.on("error", reject);
  });
}

/** File-backed /cloud/* handler used by the Vite plugin and the Docker host. */
export function createFileCloudHandler(options: FileCloudHandlerOptions = {}) {
  const cookieFile = resolve(
    options.cookieFile ??
      process.env.STARLINK_COOKIE_FILE ??
      resolve(process.cwd(), ".starlink-cookie"),
  );
  const store = cookieStore(cookieFile);
  const identity = options.identity ?? localNetworkIdentity;
  const protosetPath = resolve(
    options.protosetPath ?? resolve(process.cwd(), "public/dish.protoset"),
  );
  let routerPromise: Promise<DishClient> | null = null;
  // Keyed by URL: the dish address can change while this runs.
  let dishPromise: { url: string; client: Promise<DishClient> } | null = null;
  const protosetBytes = () => new Uint8Array(readFileSync(protosetPath));
  // Every router callback needs the same client, and the gateway ones need it
  // only as a codec — loading it dials nothing.
  const loadRouter = () =>
    (routerPromise ??= DishClient.load("router", {
      handleUrl: ROUTER_LAN_HANDLE_URL,
      protosetBytes: protosetBytes(),
    }));
  const loadDish = () => {
    const url = (options.dishHandleUrl ?? (() => dishHandleUrlFrom(null)))();
    if (dishPromise?.url !== url) {
      dishPromise = {
        url,
        client: DishClient.load("dish", { handleUrl: url, protosetBytes: protosetBytes() }),
      };
    }
    return dishPromise.client;
  };
  return createCloudHandler({
    fetch: resilientFetch,
    forgetHosts: forgetAllHosts,
    ...store,
    prepareDeviceUpdate: async (update, targetId, callGateway) =>
      prepareRouterClientUpdate(await loadRouter(), update, targetId, callGateway, identity()),
    prepareDishConfigUpdate: async (changes) => prepareDishConfigUpdate(await loadDish(), changes),
    // Encoding only — the client is never dialled here, so this works on a
    // kit whose router answers nothing on the LAN.
    prepareRouterConfigUpdate: async (update, targetId, callGateway) => {
      const client = await loadRouter();
      const context = await readRouterConfigContext(update, client, targetId, callGateway);
      return client.encodeRequest(buildRouterConfigRequest(targetId, update, context));
    },
    readRouterClients: async (targetId, callGateway) =>
      readRouterClients(await loadRouter(), targetId, callGateway),
    readRouterConfig: async (targetId, callGateway) =>
      readRouterWifiConfig(await loadRouter(), targetId, callGateway),
  });
}

export async function dispatchCloudRequest(
  req: IncomingMessage,
  res: ServerResponse,
  handler: ReturnType<typeof createCloudHandler>,
  originAllowed: (origin?: string) => boolean = isLocalOrigin,
): Promise<void> {
  if (!originAllowed(req.headers.origin)) return sendJson(res, 403, { error: "forbidden_origin" });
  const route = (req.url ?? "").split("?")[0];

  // Connect / disconnect the session pasted from the UI.
  if (route === "/cloud/session") {
    if (req.method === "DELETE") {
      const { status, body } = handler.disconnect();
      return sendJson(res, status, body);
    }
    if (req.method === "POST") {
      try {
        const { cookie } = JSON.parse((await readBody(req)) || "{}") as { cookie?: string };
        const { status, body } = await handler.connect(cookie ?? "");
        return sendJson(res, status, body);
      } catch {
        return sendJson(res, 400, {
          error: "bad_request",
          message: "Expected JSON { cookie }.",
        });
      }
    }
    return sendJson(res, 405, { error: "method_not_allowed" });
  }

  if (route === "/cloud/device" && req.method === "POST") {
    try {
      const update = JSON.parse((await readBody(req)) || "{}") as RouterClientUpdate;
      const result = await handler.updateClient(update);
      return sendJson(res, result.status, result.body);
    } catch (error) {
      return sendJson(res, 400, { error: "bad_request", message: (error as Error).message });
    }
  }

  if (route === "/cloud/dish-config" && req.method === "POST") {
    try {
      const changes = JSON.parse((await readBody(req)) || "{}") as DishConfigJson;
      const result = await handler.updateDishConfig(changes);
      return sendJson(res, result.status, result.body);
    } catch (error) {
      return sendJson(res, 400, { error: "bad_request", message: (error as Error).message });
    }
  }

  if (route === "/cloud/router-config" && req.method === "POST") {
    try {
      const update = JSON.parse((await readBody(req)) || "{}") as RouterConfigUpdate;
      const result = await handler.updateRouterConfig(update);
      return sendJson(res, result.status, result.body);
    } catch (error) {
      return sendJson(res, 400, { error: "bad_request", message: (error as Error).message });
    }
  }

  const { status, body } = await handler.handle(route);
  sendJson(res, status, body);
}

/** Save as the dev server stops. Ahead of the other exit listeners, because one of them
 *  releases the lock on the files being saved. */
export function saveWhenStopped(save: () => void, host: NodeJS.Process = process): void {
  host.prependOnceListener("exit", save);
  // Ctrl-C ends the process without an exit event unless something handles it.
  host.once("SIGINT", () => host.exit(130));
}

/** Vite plugin: serves /cloud/* from the user's own starlink.com session, held in
 *  a local .starlink-cookie file. */
export function starlinkCloudProxy(): Plugin {
  const cookieFile = resolve(
    process.env.STARLINK_COOKIE_FILE ?? resolve(process.cwd(), ".starlink-cookie"),
  );
  const { readCookie } = cookieStore(cookieFile);
  const handler = createFileCloudHandler({
    cookieFile,
    dishHandleUrl: () => dishHandleUrlFrom(readDevDishAddress()),
  });
  return {
    name: "starlink-cloud-proxy",
    async configureServer(server) {
      // Vitest stands up its own dev server, which must not claim the data directory.
      if (!process.env.VITEST) {
        process.env.HISTORIAN_EMBED = "1";
        try {
          const historian = await import("../collector/historian.mts");
          historian.setAccountSessionReader(() => readCookie() !== null);
          historian.setDevicePauser(async (clientId, paused) => {
            const { status, body } = await handler.updateClient({
              kind: "pause",
              clientId,
              paused,
            });
            if (status === 200) return;
            const message = (body as { message?: string })?.message ?? `HTTP ${status}`;
            throw new Error(status === 428 ? "No Starlink account connected" : message);
          });
          server.middlewares.use((req: IncomingMessage, res: ServerResponse, next) => {
            if (!req.url?.startsWith("/api/")) return next();
            historian.handleRequest(req, res);
          });
          // Last: the first poll can reach a rule that owes a pause, and the
          // pauser above is what sends it.
          historian.start();
          saveWhenStopped(historian.save);
        } catch (error) {
          // A second dev server would serve a window that records nothing, so the
          // one collector already running is worth stopping this one over. The
          // port is not: Vite moves to the next, and the recorder moves with it.
          if (error instanceof CollectorBusyError) throw error;
          console.warn(
            `[dev] recorder not started: ${(error as Error).message}. /api is unanswered here.`,
          );
        }
      }

      server.middlewares.use(async (req: IncomingMessage, res: ServerResponse, next) => {
        if (!(req.url ?? "").startsWith("/cloud/")) return next();
        await dispatchCloudRequest(req, res, handler);
      });
    },
  };
}
