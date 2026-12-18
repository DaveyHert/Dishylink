// The dialler against real sockets on this machine's loopback: it must prove a
// listener is there without sending it a byte, and give up when told to.

import { createServer, type AddressInfo, type Server } from "node:net";
import { afterEach, describe, expect, it } from "vitest";
import { dialRouter } from "./routerDial";

const servers: Server[] = [];

afterEach(async () => {
  await Promise.all(servers.splice(0).map((server) => new Promise((done) => server.close(done))));
});

/** A listener on a free loopback port, recording the bytes each connection sent. */
async function listener(): Promise<{ origin: string; received: Promise<number> }> {
  let report: (bytes: number) => void = () => {};
  const received = new Promise<number>((resolve) => (report = resolve));
  const server = createServer((socket) => {
    let bytes = 0;
    socket.on("data", (chunk) => (bytes += chunk.length));
    socket.on("close", () => report(bytes));
  });
  servers.push(server);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  return { origin: `http://127.0.0.1:${(server.address() as AddressInfo).port}`, received };
}

describe("dialRouter", () => {
  it("connects to a listener and hangs up without sending anything", async () => {
    const { origin, received } = await listener();
    await expect(dialRouter(origin, new AbortController().signal)).resolves.toBeUndefined();
    expect(await received).toBe(0);
  });

  it("rejects with the refusal when nothing listens", async () => {
    const { origin } = await listener();
    await new Promise((done) => servers.pop()!.close(done));
    await expect(dialRouter(origin, new AbortController().signal)).rejects.toMatchObject({
      code: "ECONNREFUSED",
    });
  });

  it("rejects with the signal's reason, without dialling, once aborted", async () => {
    const { origin } = await listener();
    const signal = AbortSignal.abort(new DOMException("too late", "TimeoutError"));
    await expect(dialRouter(origin, signal)).rejects.toMatchObject({ name: "TimeoutError" });
  });
});
