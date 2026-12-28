// What the recorder saves and when: the chart windows appended every minute, the
// heartbeat beside them, and everything on the way out.
//
// Its own data directory and its own file, for the same reasons as
// historian.roster.test.mts. The dish is stubbed with a running sample counter, so
// a sample saved twice or skipped shows; the router stays silent.

import { describe, expect, it, vi } from "vitest";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  statSync,
  utimesSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import type { IncomingMessage, ServerResponse } from "node:http";
import { join, resolve } from "node:path";
import { createFileRegistry, fromBinary, fromJson, toBinary } from "@bufbuild/protobuf";
import { FileDescriptorSetSchema } from "@bufbuild/protobuf/wkt";
import type { TelemetrySample } from "../core/telemetry.ts";
import { readJsonLines } from "./jsonLinesFile.mts";

const DATA_DIR = mkdtempSync(join(tmpdir(), "historian-saves-"));
const LEGACY_SAMPLES_FILE = join(DATA_DIR, "samples.json");
const LEGACY_CLIENT_SAMPLES_FILE = join(DATA_DIR, "client-samples.json");
const SAMPLES_FILE = join(DATA_DIR, "samples.ndjson");
const CLIENT_SAMPLES_FILE = join(DATA_DIR, "client-samples.ndjson");
const HEARTBEAT_FILE = join(DATA_DIR, "last-alive");
const DISH_URL = "http://127.0.0.1:9002/x";
const GET_HISTORY_FIELD = 1007;
const RING_LENGTH = 900;
const MINUTE_MS = 60_000;
const NOW = Date.now();

// The files an earlier version left, last written an hour ago: the time since then
// is time spent off, and these are the only record of it.
writeFileSync(
  LEGACY_SAMPLES_FILE,
  JSON.stringify([
    {
      timestampMs: NOW - 60 * MINUTE_MS,
      latencyMs: 40,
      dropRate: 0,
      downlinkBps: 1,
      uplinkBps: 1,
      powerW: 7,
      routerLatencyMs: null,
      routerPingSuccessPercent: null,
    },
  ]),
);
writeFileSync(
  LEGACY_CLIENT_SAMPLES_FILE,
  JSON.stringify([{ key: "1", macAddress: "m", atMs: NOW, downMbps: 1, upMbps: 1 }]),
);
const hourAgo = NOW / 1000 - 3_600;
utimesSync(LEGACY_SAMPLES_FILE, hourAgo, hourAgo);

const registry = createFileRegistry(
  fromBinary(FileDescriptorSetSchema, readFileSync(resolve("public/dish.protoset"))),
);
const responseSchema = registry.getMessage("SpaceX.API.Device.Response")!;

/** The dish's sample counter: one a second since a boot long before the test. */
const counterNow = () => 10_000 + Math.floor((Date.now() - NOW) / 1000);

/** The ring as the dish sends it, each sample's power being its own counter. */
function historyReply(): Response {
  const current = counterNow();
  const powerIn = new Array<number>(RING_LENGTH);
  for (let counter = current - RING_LENGTH; counter < current; counter++)
    powerIn[counter % RING_LENGTH] = counter;
  const json = {
    dishGetHistory: {
      current: String(current),
      popPingLatencyMs: new Array<number>(RING_LENGTH).fill(40),
      powerIn,
    },
  };
  const payload = toBinary(responseSchema, fromJson(responseSchema, json, { registry }));
  const body = new Uint8Array(5 + payload.length);
  new DataView(body.buffer).setUint32(1, payload.length, false);
  body.set(payload, 5);
  return new Response(body, { headers: { "grpc-status": "0" } });
}

vi.stubGlobal("fetch", async (url: string, init: { body: Uint8Array }) => {
  // The field's varint tag, after five bytes of framing.
  const field = ((init.body[5] & 0x7f) | ((init.body[6] & 0x7f) << 7)) >>> 3;
  if (url === DISH_URL && field === GET_HISTORY_FIELD) return historyReply();
  throw new TypeError("silent");
});

process.env.HISTORIAN_DATA_DIR = DATA_DIR;
process.env.HISTORIAN_EMBED = "1";
process.env.DISH_URL = DISH_URL;
process.env.ROUTER_URL = "http://127.0.0.1:9001/x";
vi.useFakeTimers();
const historian = await import("./historian.mts");

const savedCounters = () =>
  readJsonLines<TelemetrySample>(SAMPLES_FILE).map((sample) => sample.powerW);

/** The restored sample, then every counter from the start of the first ring. */
function everyCounterUpTo(newest: number): number[] {
  const first = 10_000 - RING_LENGTH;
  return [7, ...Array.from({ length: newest - first + 1 }, (_, index) => first + index)];
}

/** The `recorderOff` episodes a recorder wrote into its data directory. */
const timesOff = (dataDir: string) =>
  readJsonLines<{ key: string; startMs: number }>(join(dataDir, "alerts.ndjson")).filter(
    (episode) => episode.key === "recorderOff",
  );

describe("the recorder's saves", () => {
  it("moves an older version's files into the new format", () => {
    expect(savedCounters()).toEqual([7]);
    expect(readJsonLines(CLIENT_SAMPLES_FILE)).toHaveLength(1);
    expect(existsSync(LEGACY_SAMPLES_FILE)).toBe(false);
    expect(existsSync(LEGACY_CLIENT_SAMPLES_FILE)).toBe(false);
  });

  it("still reports the time off that only the older file knew about", () => {
    const [episode] = timesOff(DATA_DIR);
    expect(Math.abs(episode.startMs - (NOW - 60 * MINUTE_MS))).toBeLessThan(1_000);
  });

  it("appends each sample once, a minute at a time", async () => {
    historian.start();
    const { ino } = statSync(SAMPLES_FILE);
    await vi.advanceTimersByTimeAsync(5 * MINUTE_MS + 1_000);
    const saved = savedCounters();
    expect(saved).toEqual(everyCounterUpTo(saved.at(-1)!));
    expect(counterNow() - saved.at(-1)!).toBeLessThan(10);
    // Appended to, not replaced.
    expect(statSync(SAMPLES_FILE).ino).toBe(ino);
  });

  it("touches the heartbeat every minute", async () => {
    rmSync(HEARTBEAT_FILE);
    await vi.advanceTimersByTimeAsync(MINUTE_MS);
    expect(existsSync(HEARTBEAT_FILE)).toBe(true);
  });

  it("saves what came after the last minute on the way out", async () => {
    await vi.advanceTimersByTimeAsync(40_000);
    expect(counterNow() - savedCounters().at(-1)!).toBeGreaterThan(30);
    rmSync(HEARTBEAT_FILE);
    historian.save();
    expect(counterNow() - savedCounters().at(-1)!).toBeLessThan(10);
    expect(existsSync(HEARTBEAT_FILE)).toBe(true);
  });

  it("does not call the age of the samples time off when the heartbeat is recent", async () => {
    const dataDir = mkdtempSync(join(tmpdir(), "historian-heartbeat-"));
    const samplesFile = join(dataDir, "samples.json");
    writeFileSync(samplesFile, "[]");
    writeFileSync(join(dataDir, "last-alive"), "");
    const minutesAgo = (minutes: number) => Date.now() / 1000 - minutes * 60;
    utimesSync(samplesFile, minutesAgo(9), minutesAgo(9));
    utimesSync(join(dataDir, "last-alive"), minutesAgo(1), minutesAgo(1));
    process.env.HISTORIAN_DATA_DIR = dataDir;
    vi.resetModules();
    await import("./historian.mts");
    expect(existsSync(samplesFile)).toBe(false);
    expect(timesOff(dataDir)).toEqual([]);
  });

  it("starts with an alerts file it cannot replace, and saves the time off once it can", async () => {
    const dataDir = mkdtempSync(join(tmpdir(), "historian-locked-"));
    const heartbeat = join(dataDir, "last-alive");
    const inTheWay = join(dataDir, "alerts.ndjson.tmp");
    writeFileSync(heartbeat, "");
    const tenMinutesAgo = Date.now() / 1000 - 600;
    utimesSync(heartbeat, tenMinutesAgo, tenMinutesAgo);
    mkdirSync(inTheWay);
    process.env.HISTORIAN_DATA_DIR = dataDir;
    vi.resetModules();
    const locked = await import("./historian.mts");
    expect(timesOff(dataDir)).toEqual([]);

    const announced: string[] = [];
    locked.onAlertTransitions((transitions) => {
      for (const { kind, key } of transitions) announced.push(`${kind} ${key}`);
    });
    const unsaved = () => {
      let body = "";
      locked.handleRequest(
        { url: "/api/alerts", method: "GET", headers: {} } as unknown as IncomingMessage,
        {
          setHeader: () => {},
          end: (sent: string) => (body = sent),
        } as unknown as ServerResponse,
      );
      return (JSON.parse(body) as { unsaved: unknown }).unsaved;
    };
    // One refusal may be a moment's.
    locked.save();
    expect(unsaved()).toBeNull();
    expect(announced).toEqual([]);
    await vi.advanceTimersByTimeAsync(MINUTE_MS);
    locked.save();
    const alertsFile = join(dataDir, "alerts.ndjson");
    expect(unsaved()).toEqual({ filePath: alertsFile, reason: "refused" });
    expect(locked.unsavedFile()?.message).toBeTruthy();

    rmSync(inTheWay, { recursive: true });
    locked.save();
    expect(timesOff(dataDir)).toHaveLength(1);
    expect(unsaved()).toBeNull();
    expect(announced).toEqual(["fired historyNotSaved", "cleared historyNotSaved"]);
  });
});
