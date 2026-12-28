// A history file that cannot be written must cost the user nothing but the wait. The
// recorder runs inside the desktop app, so a store that threw here took the whole app
// down, on every start, over one locked file.
//
// A directory standing where the file (or its temp file) goes refuses the write on
// every platform, and removing it is the lock being lifted.

import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AlertStore } from "./alertStore.mts";
import { ClientStore } from "./clientStore.mts";
import { EnergyStore } from "./energyStore.mts";
import { EventStore } from "./eventStore.mts";
import { readJsonLines, tryAppendJsonLines } from "./jsonLinesFile.mts";
import { LatencyStore } from "./latencyStore.mts";
import { ObstructionStore } from "./obstructionStore.mts";
import { PostmortemStore } from "./postmortemStore.mts";
import { ThermalStore } from "./thermalStore.mts";
import type { OutageReport } from "../core/postmortem.ts";

let dir: string;
let file: string;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "failed-saves-"));
  file = join(dir, "log.ndjson");
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
  rmSync(dir, { recursive: true, force: true });
});

const refuseReplacing = () => mkdirSync(`${file}.tmp`);
const allowReplacing = () => rmSync(`${file}.tmp`, { recursive: true });

/** Appends go to the file itself, so it is moved out of the way meanwhile. */
function refuseAppending(): void {
  if (existsSync(file)) renameSync(file, `${file}.aside`);
  mkdirSync(file);
}
function allowAppending(): void {
  rmSync(file, { recursive: true });
  if (existsSync(`${file}.aside`)) renameSync(`${file}.aside`, file);
}

describe("a log that is replaced whole", () => {
  const now = Date.now();
  const stores = {
    alerts: () => {
      const store = new AlertStore(file);
      return { store, add: () => store.open("dish", "dishWaterDetected", now) };
    },
    thermal: () => {
      const store = new ThermalStore(file);
      return { store, add: () => store.open("thermalThrottle", now) };
    },
    events: () => {
      const store = new EventStore(file);
      const event = {
        startMs: now,
        durationMs: 1,
        cause: "OBSTRUCTED",
        severity: "warning",
      } as const;
      return { store, add: () => store.upsert([event]) };
    },
    reports: () => {
      const store = new PostmortemStore(file);
      return { store, add: () => store.add({ id: "one", endMs: now } as OutageReport) };
    },
    obstructions: () => {
      const store = new ObstructionStore(file);
      return {
        store,
        add: () => store.record({ takenAtMs: now, gridSize: 1, packedCells: "AA==" }),
      };
    },
  };

  it.each(Object.entries(stores))("keeps %s until they can be saved", (_name, make) => {
    const { store, add } = make();
    refuseReplacing();
    expect(add).not.toThrow();
    store.saveIfPending();
    expect(readJsonLines(file)).toEqual([]);

    allowReplacing();
    store.saveIfPending();
    expect(readJsonLines(file)).toHaveLength(1);
  });

  it("writes nothing when every save worked", () => {
    const { store, add } = stores.alerts();
    add();
    rmSync(file);
    store.saveIfPending();
    expect(existsSync(file)).toBe(false);
  });
});

describe("a log that cannot be read", () => {
  // A directory reads as EISDIR on every platform, and for root too.
  beforeEach(() => mkdirSync(file));

  it.each([
    ["alerts", () => new AlertStore(file)],
    ["devices", () => new ClientStore(file)],
    ["energy", () => new EnergyStore(file)],
    ["latency", () => new LatencyStore(file)],
  ] as const)("does not stop the %s store opening", (_name, open) => {
    expect(open).not.toThrow();
  });

  it("is moved aside, not overwritten, by the next save", () => {
    writeFileSync(join(file, "kept"), "");
    new AlertStore(file).open("dish", "dishWaterDetected", Date.now());
    expect(readJsonLines(file)).toHaveLength(1);
    expect(existsSync(join(`${file}.failed`, "kept"))).toBe(true);
  });
});

describe("a log that is appended to", () => {
  it("reports an energy minute it could not save, and takes it later", () => {
    const store = new EnergyStore(file);
    const bucket = { minute: Math.floor(Date.now() / 60_000) * 60, wattSeconds: 60, samples: 60 };
    refuseAppending();
    expect(store.append(bucket)).toBe(false);
    expect(store.lastWrittenMinute).toBe(-1);

    allowAppending();
    expect(store.append(bucket)).toBe(true);
    expect(store.lastWrittenMinute).toBe(bucket.minute);
    expect(readJsonLines(file)).toEqual([bucket]);
  });

  it("offers a device's minute again after a failure, once", () => {
    const store = new ClientStore(file);
    const start = Math.floor(Date.now() / 60_000) * 60_000;
    const reading = { key: "1", macAddress: "m", downMbps: 5, upMbps: 1, rxBytes: 0, txBytes: 0 };
    store.ingest([reading], start);
    refuseAppending();
    expect(() => store.ingest([], start + 60_000)).not.toThrow();

    allowAppending();
    store.ingest([], start + 120_000);
    store.ingest([], start + 180_000);
    expect(readJsonLines(file)).toHaveLength(1);
  });

  it("leaves the saved rows alone", () => {
    writeFileSync(file, '{"minute":1}\n');
    refuseAppending();
    expect(tryAppendJsonLines(file, [{ minute: 2 }])).toBe(false);
    allowAppending();
    expect(tryAppendJsonLines(file, [{ minute: 2 }])).toBe(true);
    expect(readJsonLines(file)).toEqual([{ minute: 1 }, { minute: 2 }]);
  });
});

describe("minutes past their retention", () => {
  const longAgo = Date.UTC(new Date().getUTCFullYear() - 3, 5, 15) / 1000;
  const source = { count: 0, sumMs: 0, sumSqMs: 0, minMs: null, maxMs: null, bins: [] };

  it.each([
    ["energy", EnergyStore, { minute: longAgo, wattSeconds: 60, samples: 60 }],
    [
      "latency",
      LatencyStore,
      { minute: longAgo, samples: 60, dish: source, router: source, dropSum: 0, dropCount: 0 },
    ],
  ] as const)("stay in the %s log until their month is archived", (_name, Store, row) => {
    writeFileSync(file, `${JSON.stringify(row)}\n`);
    const monthly = join(dir, "log-monthly.ndjson");
    writeFileSync(monthly, "");
    chmodSync(monthly, 0o444);
    const store = new Store(file);
    expect(readJsonLines(file)).toHaveLength(1);

    chmodSync(monthly, 0o644);
    expect(store.compact()).toBe(1);
    expect(readJsonLines(file)).toEqual([]);
    expect(readJsonLines(monthly)).toHaveLength(1);
  });
});
