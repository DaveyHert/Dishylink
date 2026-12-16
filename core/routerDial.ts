// The router dialler for hosts with Node's sockets: the recorder, the desktop app's
// main process, the Docker host and the dev server. Kept out of routerEndpoint so
// that module stays free of Node imports and its tests run on fake timers.

import { connect } from "node:net";
import type { RouterDial } from "./routerEndpoint";

export const dialRouter: RouterDial = (origin, signal) =>
  new Promise((resolve, reject) => {
    if (signal.aborted) return reject(signal.reason);
    const { hostname, port } = new URL(origin);
    // URL keeps an IPv6 host in brackets, which a socket does not take.
    const socket = connect({ host: hostname.replace(/^\[|\]$/g, ""), port: Number(port) });
    const done = (outcome: () => void) => {
      signal.removeEventListener("abort", onAbort);
      socket.destroy();
      outcome();
    };
    const onAbort = () => done(() => reject(signal.reason));
    signal.addEventListener("abort", onAbort, { once: true });
    socket.once("connect", () => done(resolve));
    socket.once("error", (error) => done(() => reject(error)));
  });
