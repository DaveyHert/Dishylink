// When the recorder writes its files: the large chart windows seldom, the
// heartbeat every minute, and everything on the way out.
//
// Its own data directory and its own file, for the same reasons as
// historian.roster.test.mts. Both devices are stubbed silent: nothing here needs
// an answer, only the window restored from disk below.

import { describe, expect, it, vi } from "vitest";
import { existsSync, mkdtempSync, readFileSync, rmSync, utimesSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const DATA_DIR = mkdtempSync(join(tmpdir(), "historian-snapshots-"));
const SAMPLES_FILE = join(DATA_DIR, "samples.json");
const CLIENT_SAMPLES_FILE = join(DATA_DIR, "client-samples.json");
const HEARTBEAT_FILE = join(DATA_DIR, "last-alive");
const MINUTE_MS = 60_000;
const NOW = Date.now();

writeFileSync(
  SAMPLES_FILE,
  JSON.stringify([
    {
      timestampMs: NOW - 10 * MINUTE_MS,
      latencyMs: 40,
      dropRate: 0,
      downlinkBps: 1,
      uplinkBps: 1,
      powerW: 80,
      routerLatencyMs: null,
      routerPingSuccessPercent: null,
    },
  ]),
);
writeFileSync(
  CLIENT_SAMPLES_FILE,
  JSON.stringify([{ key: "1", macAddress: "m", atMs: NOW, downMbps: 1, upMbps: 1 }]),
);
// Last saved nine minutes ago and alive one minute ago, as after a crash between saves.
writeFileSync(HEARTBEAT_FILE, "");
const secondsAgo = (seconds: number) => NOW / 1000 - seconds;
utimesSync(SAMPLES_FILE, secondsAgo(540), secondsAgo(540));
utimesSync(HEARTBEAT_FILE, secondsAgo(60), secondsAgo(60));

process.env.HISTORIAN_DATA_DIR = DATA_DIR;
process.env.HISTORIAN_EMBED = "1";
vi.stubGlobal("fetch", () => Promise.reject(new Error("silent")));
vi.useFakeTimers();
const historian = await import("./historian.mts");

const FILES = [SAMPLES_FILE, CLIENT_SAMPLES_FILE, HEARTBEAT_FILE];
const written = () => FILES.filter((file) => existsSync(file));
const clear = () => FILES.forEach((file) => rmSync(file, { force: true }));

describe("the recorder's saves", () => {
  it("does not call the time since the last large save time spent off", () => {
    const alerts = join(DATA_DIR, "alerts.ndjson");
    expect(existsSync(alerts) ? readFileSync(alerts, "utf8") : "").not.toContain("recorderOff");
  });

  it("touches the heartbeat every minute and the chart windows every ten", async () => {
    historian.start();
    clear();
    await vi.advanceTimersByTimeAsync(9.5 * MINUTE_MS);
    expect(written()).toEqual([HEARTBEAT_FILE]);
    await vi.advanceTimersByTimeAsync(MINUTE_MS);
    expect(written()).toEqual(FILES);
  });

  it("saves everything on the way out", () => {
    clear();
    historian.saveBeforeExit();
    expect(written()).toEqual(FILES);
  });
});
