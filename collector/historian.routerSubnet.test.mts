// Where the recorder looks for a router that is not at the default address, with
// this host inside another of Starlink's subnets and the dish saying whether a
// router is there.
//
// Its own data directory and its own file, for the same reasons as
// historian.roster.test.mts.

import { describe, expect, it, vi } from "vitest";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { createFileRegistry, fromBinary, fromJson, toBinary } from "@bufbuild/protobuf";
import { FileDescriptorSetSchema } from "@bufbuild/protobuf/wkt";

vi.mock("node:os", async (importOriginal) => ({
  ...(await importOriginal<typeof import("node:os")>()),
  networkInterfaces: () => ({
    en0: [
      {
        address: "10.3.8.207",
        netmask: "255.255.0.0",
        family: "IPv4",
        mac: "aa:bb:cc:00:00:09",
        internal: false,
        cidr: "10.3.8.207/16",
      },
    ],
  }),
}));

const registry = createFileRegistry(
  fromBinary(FileDescriptorSetSchema, readFileSync(resolve("public/dish.protoset"))),
);
const responseSchema = registry.getMessage("SpaceX.API.Device.Response")!;

function reply(json: Parameters<typeof fromJson>[1]): Response {
  const payload = toBinary(responseSchema, fromJson(responseSchema, json, { registry }));
  const body = new Uint8Array(5 + payload.length);
  new DataView(body.buffer).setUint32(1, payload.length, false);
  body.set(payload, 5);
  return new Response(body, { headers: { "grpc-status": "0" } });
}

let routerRole = "BYPASSED";
let routerUp = false;
const asked = new Set<string>();

vi.stubGlobal("fetch", async (url: string) => {
  const { hostname } = new URL(url);
  if (hostname === "192.168.100.1")
    return reply({
      dishGetStatus: {
        downstreamRouters: {
          "Router-1": { role: routerRole, lastSeen: String(BigInt(Date.now()) * 1_000_000n) },
        },
      },
    });
  asked.add(hostname);
  if (routerUp && hostname === "10.3.0.1") return reply({ wifiGetStatus: {} });
  throw new TypeError("connection refused");
});

// Connections count as contact too: an address that must be left alone is not dialled.
vi.mock("../core/routerDial.ts", () => ({
  dialRouter: async (origin: string) => {
    const { hostname } = new URL(origin);
    asked.add(hostname);
    if (!routerUp || hostname !== "10.3.0.1") throw new Error("connection refused");
  },
}));

process.env.HISTORIAN_DATA_DIR = mkdtempSync(join(tmpdir(), "historian-router-subnet-"));
process.env.HISTORIAN_EMBED = "1";

vi.useFakeTimers();
const historian = await import("./historian.mts");

async function askedOver(durationMs: number): Promise<string[]> {
  asked.clear();
  await vi.advanceTimersByTimeAsync(durationMs);
  return [...asked];
}

// One recorder throughout: each case starts from the state the last one left.
describe("a router on another of Starlink's subnets", () => {
  it("is not looked for there while the dish lists none that would answer", async () => {
    historian.start();
    expect(await askedOver(30_000)).toEqual(["192.168.1.1"]);
    expect(historian.isRouterListedByDish()).toBe(false);
  });

  it("is found once the dish lists it, and is then the only address asked", async () => {
    routerRole = "CONTROLLER";
    routerUp = true;
    await vi.advanceTimersByTimeAsync(15_000);
    expect(historian.isRouterListedByDish()).toBe(true);
    expect(await askedOver(30_000)).toEqual(["10.3.0.1"]);
  });
});
