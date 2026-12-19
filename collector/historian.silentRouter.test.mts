// What the recorder does when its router stops answering: how often it goes on
// asking, and what it writes down meanwhile.
//
// Its own data directory and its own file, for the same reasons as
// historian.roster.test.mts.

import { describe, expect, it, vi } from "vitest";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { createFileRegistry, fromBinary, fromJson, toBinary } from "@bufbuild/protobuf";
import { FileDescriptorSetSchema } from "@bufbuild/protobuf/wkt";

const DATA_DIR = mkdtempSync(join(tmpdir(), "historian-silent-router-"));
const ROUTER_URL = "http://127.0.0.1:9001/x";
const GET_STATUS_FIELD = 1004;
const GET_CLIENTS_FIELD = 3002;
const MINUTE_MS = 60_000;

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

/** The request's field number, from the varint tag after five bytes of framing. */
function requestedField(body: Uint8Array): number {
  let tag = 0;
  for (let index = 5, shift = 0; index < body.length; index++, shift += 7) {
    tag |= (body[index] & 0x7f) << shift;
    if ((body[index] & 0x80) === 0) break;
  }
  return tag >>> 3;
}

let routerUp = true;
let routerRole = "CONTROLLER";
let routerAsks = 0;
/** Sent in place of every router reply while set. */
let routerRepliesWith: (() => Response) | null = null;

vi.stubGlobal("fetch", async (url: string, init: { body: Uint8Array }) => {
  const field = requestedField(init.body);
  if (url === ROUTER_URL) {
    routerAsks++;
    if (!routerUp) throw new TypeError("connection refused");
    if (routerRepliesWith) return routerRepliesWith();
    if (field !== GET_CLIENTS_FIELD) return reply({ wifiGetStatus: {} });
    return reply({
      wifiGetClients: {
        clients: [
          {
            macAddress: "aa:bb:cc:00:00:01",
            clientId: 111,
            iface: "RF_5GHZ",
            rxStats: { bytes: "5000", throughputMbpsLast15sAvg: 8 },
            txStats: { bytes: "2000", throughputMbpsLast15sAvg: 2 },
          },
        ],
      },
    });
  }
  if (field !== GET_STATUS_FIELD) throw new TypeError("not stubbed");
  return reply({
    dishGetStatus: {
      downstreamRouters: {
        "Router-1": { role: routerRole, lastSeen: String(BigInt(Date.now()) * 1_000_000n) },
      },
    },
  });
});

process.env.HISTORIAN_DATA_DIR = DATA_DIR;
process.env.HISTORIAN_EMBED = "1";
process.env.ROUTER_URL = ROUTER_URL;

vi.useFakeTimers();
const historian = await import("./historian.mts");

/** Start of the newest minute written to the per-device log. */
function newestDeviceMinuteMs(): number {
  const rows = readFileSync(join(DATA_DIR, "clients.ndjson"), "utf8").trim().split("\n");
  return (JSON.parse(rows[rows.length - 1]) as { minute: number }).minute * 1_000;
}

async function asksOver(durationMs: number): Promise<number> {
  routerAsks = 0;
  await vi.advanceTimersByTimeAsync(durationMs);
  return routerAsks;
}

// One recorder throughout: each case starts from the state the last one left.
describe("a router that stops answering", () => {
  it("is polled at full rate while it answers", async () => {
    historian.start();
    expect(await asksOver(MINUTE_MS)).toBeGreaterThan(290);
  });

  it("stops being recorded within seconds, rather than at its last speed", async () => {
    const wentSilentMs = Date.now();
    routerUp = false;
    await vi.advanceTimersByTimeAsync(2 * MINUTE_MS);
    expect(newestDeviceMinuteMs()).toBeLessThanOrEqual(wentSilentMs + 6_000);
    // The last minute that did have readings is still written out.
    expect(newestDeviceMinuteMs()).toBeGreaterThan(wentSilentMs - MINUTE_MS);
  });

  it("is asked at most every five seconds while the dish still lists it", async () => {
    expect(await asksOver(5 * MINUTE_MS)).toBeLessThanOrEqual(60);
  });

  it("is asked once a minute when the dish says it is bypassed", async () => {
    routerRole = "BYPASSED";
    await vi.advanceTimersByTimeAsync(2 * MINUTE_MS);
    expect(await asksOver(10 * MINUTE_MS)).toBeLessThanOrEqual(11);
  });

  it("is back at full rate within seconds of the dish listing it again", async () => {
    routerRole = "CONTROLLER";
    routerUp = true;
    await vi.advanceTimersByTimeAsync(10_000);
    expect(await asksOver(MINUTE_MS)).toBeGreaterThan(290);
    expect(newestDeviceMinuteMs()).toBeGreaterThan(Date.now() - 3 * MINUTE_MS);
  });

  it("is not silent while it answers with gRPC errors", async () => {
    routerRepliesWith = () => new Response("", { headers: { "grpc-status": "7" } });
    await vi.advanceTimersByTimeAsync(MINUTE_MS);
    expect(await asksOver(MINUTE_MS)).toBeGreaterThan(290);
  });

  it("counts as silent when what replies is another device's web page", async () => {
    routerRepliesWith = () => new Response("<!DOCTYPE html><html></html>");
    await vi.advanceTimersByTimeAsync(MINUTE_MS);
    expect(await asksOver(5 * MINUTE_MS)).toBeLessThanOrEqual(60);
  });
});
