// Dev-server route to the Starlink router, replacing a plain `server.proxy`
// entry so the request can go to whichever of the router's addresses is listening.
//
// The router's IPv4 address is one another router can be using, in which case it
// answers from an IPv6 address instead (see core/routerEndpoint). The body is
// buffered because the request goes to a second address when the first turns out
// not to be the router, and a streamed body is spent by then.
//
// Bytes, not a string: this carries grpc-web frames, and decoding them as text
// corrupts every non-UTF8 byte in the payload.

import type { IncomingMessage, ServerResponse } from "node:http";
import { rmSync, writeFileSync } from "node:fs";
import { networkInterfaces } from "node:os";
import type { Plugin } from "vite";
import { ROUTER_LAN_ADDRESS } from "../core/dishClient";
import { normalizeIpAddress } from "../core/ipAddress";
import { dialRouter } from "../core/routerDial";
import { createRouterOrigins } from "../core/routerEndpoint";
import { DEV_ROUTER_ADDRESS_FILE, readDevRouterAddress } from "../collector/devRouterAddress.mts";

import { isLocalOrigin } from "../collector/localOrigin.mts";

const MAX_PROXY_BODY_BYTES = 1024 * 1024;
const ALLOWED_GRPC_PATH = "/SpaceX.API.Device.Device/Handle";

/** Set by the response itself, or meaningless once fetch has decoded the body. */
export const SKIP_RESPONSE_HEADERS = new Set([
  "content-length",
  "content-encoding",
  "transfer-encoding",
  "connection",
  "set-cookie",
]);

export function readBody(
  request: IncomingMessage,
  maxBytes = MAX_PROXY_BODY_BYTES,
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let total = 0;
    let rejected = false;
    request.on("data", (chunk: Buffer) => {
      if (rejected) return;
      total += chunk.length;
      if (total > maxBytes) {
        rejected = true;
        reject(new Error("request body too large"));
        return;
      }
      chunks.push(chunk);
    });
    request.on("end", () => {
      if (!rejected) resolve(Buffer.concat(chunks));
    });
    request.on("error", reject);
  });
}

/** The dish drops requests carrying a browser Referer/Origin it does not know,
 *  and the router is the same service — so neither is forwarded. Cookies and
 *  Authorization headers are stripped so localhost credentials never leak to LAN boxes. */
export function forwardableHeaders(request: IncomingMessage): Headers {
  const headers = new Headers();
  for (const [name, value] of Object.entries(request.headers)) {
    if (value === undefined) continue;
    const lower = name.toLowerCase();
    if (lower === "referer" || lower === "origin" || lower === "host") continue;
    if (lower === "connection" || lower === "content-length") continue;
    if (lower === "cookie" || lower === "authorization") continue;
    headers.set(lower, Array.isArray(value) ? value.join(", ") : value);
  }
  return headers;
}

export function routerProxy(): Plugin {
  const origins = createRouterOrigins(
    () =>
      Object.values(networkInterfaces())
        .flat()
        .filter((entry) => entry && entry.family === "IPv6" && !entry.internal)
        .map((entry) => entry!.address),
    readDevRouterAddress,
    dialRouter,
  );

  return {
    name: "starlink-router-proxy",
    configureServer(server) {
      server.middlewares.use(async (req: IncomingMessage, res: ServerResponse, next) => {
        const url = req.url ?? "";

        if (url === "/router-address") {
          const answer = () => {
            res.statusCode = 200;
            res.setHeader("content-type", "application/json");
            res.end(
              JSON.stringify({
                router: readDevRouterAddress(),
                routerDefault: ROUTER_LAN_ADDRESS,
              }),
            );
          };
          if (req.method === "GET") return answer();
          if (req.method === "POST") {
            if (!isLocalOrigin(req.headers.origin)) {
              res.statusCode = 403;
              res.setHeader("content-type", "application/json");
              return res.end(JSON.stringify({ error: "forbidden_origin" }));
            }
            let parsed: { address?: string | null };
            try {
              parsed = JSON.parse((await readBody(req)).toString("utf8") || "{}") as {
                address?: string | null;
              };
            } catch {
              res.statusCode = 400;
              res.setHeader("content-type", "application/json");
              return res.end(JSON.stringify({ error: "invalid_json" }));
            }
            const { address } = parsed;
            if (address === null || address === undefined || address === "") {
              rmSync(DEV_ROUTER_ADDRESS_FILE, { force: true });
              return answer();
            }
            const normalized = normalizeIpAddress(address);
            if (!normalized) {
              res.statusCode = 400;
              res.setHeader("content-type", "application/json");
              return res.end(JSON.stringify({ error: "invalid" }));
            }
            writeFileSync(DEV_ROUTER_ADDRESS_FILE, normalized, "utf8");
            return answer();
          }
          res.statusCode = 405;
          return res.end();
        }

        if (!url.startsWith("/router/")) return next();
        if (!isLocalOrigin(req.headers.origin)) {
          res.statusCode = 403;
          res.setHeader("content-type", "application/json");
          return res.end(JSON.stringify({ error: "forbidden_origin" }));
        }

        const path = url.slice("/router".length).split("?")[0];
        if (req.method !== "POST" || path !== ALLOWED_GRPC_PATH) {
          res.statusCode = 404;
          res.setHeader("content-type", "text/plain");
          return res.end("not found");
        }
        const headers = forwardableHeaders(req);

        try {
          const body = await readBody(req);
          const upstream = await origins.run(
            (origin, timeoutMs) =>
              fetch(origin + path, {
                method: req.method,
                headers,
                body: body as BodyInit,
                redirect: "manual",
                signal: AbortSignal.timeout(timeoutMs),
              }),
            10_000,
          );
          upstream.headers.forEach((value, name) => {
            if (!SKIP_RESPONSE_HEADERS.has(name.toLowerCase())) res.setHeader(name, value);
          });
          res.setHeader("content-type", "application/grpc-web+proto");
          res.statusCode = upstream.status;
          res.end(Buffer.from(await upstream.arrayBuffer()));
        } catch (error) {
          // Nobody answered at any address. A 502 keeps this distinguishable
          // from the router answering with an error of its own.
          res.statusCode = 502;
          res.setHeader("content-type", "text/plain");
          res.end(`router unreachable: ${(error as Error).message}`);
        }
      });
    },
  };
}
