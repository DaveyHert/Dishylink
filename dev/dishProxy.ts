// Dev-server route to the Starlink dish, following the address the settings row
// writes. Body handling matches dev/routerProxy: grpc-web frames are bytes, and
// the dish drops a request that carries a browser Referer/Origin.

import type { IncomingMessage, ServerResponse } from "node:http";
import { rmSync, writeFileSync } from "node:fs";
import type { Plugin } from "vite";
import { DISH_LAN_ADDRESS } from "../core/dishClient";
import { dishOriginFrom } from "../core/dishEndpoint";
import { normalizeIpAddress } from "../core/ipAddress";
import { DEV_DISH_ADDRESS_FILE, readDevDishAddress } from "../collector/devDishAddress.mts";
import { SKIP_RESPONSE_HEADERS, forwardableHeaders, readBody } from "./routerProxy";
import { isLocalOrigin } from "../collector/localOrigin.mts";

const ALLOWED_GRPC_PATH = "/SpaceX.API.Device.Device/Handle";

/** For pointing a dev run at a stand-in. */
const DISH_ORIGIN_OVERRIDE = process.env.DISH_URL ? new URL(process.env.DISH_URL).origin : null;

export function dishProxy(): Plugin {
  return {
    name: "starlink-dish-proxy",
    configureServer(server) {
      server.middlewares.use(async (req: IncomingMessage, res: ServerResponse, next) => {
        const url = req.url ?? "";

        if (url === "/dish-address") {
          const answer = () => {
            res.statusCode = 200;
            res.setHeader("content-type", "application/json");
            res.end(
              JSON.stringify({
                dish: readDevDishAddress(),
                dishDefault: DISH_LAN_ADDRESS,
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
              rmSync(DEV_DISH_ADDRESS_FILE, { force: true });
              return answer();
            }
            const normalized = normalizeIpAddress(address);
            if (!normalized) {
              res.statusCode = 400;
              res.setHeader("content-type", "application/json");
              return res.end(JSON.stringify({ error: "invalid" }));
            }
            writeFileSync(DEV_DISH_ADDRESS_FILE, normalized, "utf8");
            return answer();
          }
          res.statusCode = 405;
          return res.end();
        }

        if (!url.startsWith("/dishy/")) return next();
        if (!isLocalOrigin(req.headers.origin)) {
          res.statusCode = 403;
          res.setHeader("content-type", "application/json");
          return res.end(JSON.stringify({ error: "forbidden_origin" }));
        }

        const path = url.slice("/dishy".length).split("?")[0];
        if (req.method !== "POST" || path !== ALLOWED_GRPC_PATH) {
          res.statusCode = 404;
          res.setHeader("content-type", "text/plain");
          return res.end("not found");
        }
        const headers = forwardableHeaders(req);

        try {
          const body = await readBody(req);
          const origin = DISH_ORIGIN_OVERRIDE ?? dishOriginFrom(readDevDishAddress());
          const upstream = await fetch(origin + path, {
            method: req.method,
            headers,
            body: body as BodyInit,
            redirect: "manual",
            signal: AbortSignal.timeout(10_000),
          });
          upstream.headers.forEach((value, name) => {
            if (!SKIP_RESPONSE_HEADERS.has(name.toLowerCase())) res.setHeader(name, value);
          });
          res.setHeader("content-type", "application/grpc-web+proto");
          res.statusCode = upstream.status;
          res.end(Buffer.from(await upstream.arrayBuffer()));
        } catch (error) {
          // Nobody answered. A 502 keeps this distinguishable from the dish
          // answering with an error of its own.
          res.statusCode = 502;
          res.setHeader("content-type", "text/plain");
          res.end(`dish unreachable: ${(error as Error).message}`);
        }
      });
    },
  };
}
