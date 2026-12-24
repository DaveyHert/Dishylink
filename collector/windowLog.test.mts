// The file carries a window across a restart, so these cover what each save writes
// and what a crash, an update or a failed write leaves for the next start to read.

import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { readJsonLines } from "./jsonLinesFile.mts";
import { migrateJsonArray, WindowLog } from "./windowLog.mts";

vi.mock("node:fs", async (importOriginal) => {
  const fs = await importOriginal<typeof import("node:fs")>();
  return { ...fs, readFileSync: vi.fn(fs.readFileSync), rmSync: vi.fn(fs.rmSync) };
});

/** Make the next call fail as a disk error would. */
function failOnce(call: typeof readFileSync | typeof rmSync): void {
  vi.mocked(call).mockImplementationOnce(() => {
    throw new Error("EIO");
  });
}

interface Row {
  at: number;
}

const HOUR_MS = 3_600_000;
let dir: string;
let file: string;
let legacyFile: string;
/** Stands in for the store's in-memory window. */
let held: Row[];

beforeEach(() => {
  vi.useFakeTimers();
  dir = mkdtempSync(join(tmpdir(), "windowlog-"));
  file = join(dir, "rows.ndjson");
  legacyFile = join(dir, "rows.json");
  held = [];
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

afterEach(() => {
  vi.useRealTimers();
  rmSync(dir, { recursive: true, force: true });
});

const saved = () => readJsonLines<Row>(file).map((row) => row.at);

/** A log as a store opens it. */
function open(oldestLive = 0): WindowLog<Row> {
  const log = new WindowLog<Row>(file, () => held);
  held = log.open((row) => row.at >= oldestLive);
  return log;
}

function record(log: WindowLog<Row>, ...times: number[]): void {
  const rows = times.map((at) => ({ at }));
  held.push(...rows);
  log.add(rows);
}

describe("WindowLog.save", () => {
  it("adds only the new rows, leaving expired ones for the trim", () => {
    const log = open();
    record(log, 1, 2);
    log.save();
    held = held.slice(1);
    record(log, 3);
    log.save();
    log.save();
    expect(saved()).toEqual([1, 2, 3]);
  });

  it("trims to the window every hour", () => {
    const log = open();
    record(log, 1, 2);
    log.save();
    held = held.slice(1);
    vi.advanceTimersByTime(HOUR_MS - 1);
    record(log, 3);
    log.save();
    expect(saved()).toEqual([1, 2, 3]);
    vi.advanceTimersByTime(1);
    record(log, 4);
    log.save();
    expect(saved()).toEqual([2, 3, 4]);
    // Rows written by the trim are not appended again after it.
    record(log, 5);
    log.save();
    expect(saved()).toEqual([2, 3, 4, 5]);
  });

  it("keeps to the trim schedule when the system clock is set back", () => {
    const log = open();
    record(log, 1);
    log.save();
    held = [];
    vi.setSystemTime(Date.now() - 5 * HOUR_MS);
    vi.advanceTimersByTime(HOUR_MS);
    record(log, 2);
    log.save();
    expect(saved()).toEqual([2]);
  });

  it("goes on appending while a trim fails, then trims once it can", () => {
    const log = open();
    record(log, 1);
    log.save();
    held = [];
    // A directory in the temp file's place refuses the trim but not the append.
    mkdirSync(`${file}.tmp`);
    vi.advanceTimersByTime(HOUR_MS);
    record(log, 2);
    log.save();
    record(log, 3);
    log.save();
    expect(saved()).toEqual([1, 2, 3]);
    rmSync(`${file}.tmp`, { recursive: true });
    log.save();
    expect(saved()).toEqual([2, 3]);
  });

  it("loses nothing to an append that failed", () => {
    const log = open();
    record(log, 1);
    log.save();
    // A directory in the file's place refuses both the append and the trim.
    rmSync(file);
    mkdirSync(file);
    record(log, 2);
    log.save();
    record(log, 3);
    log.save();
    rmSync(file, { recursive: true });
    log.save();
    expect(saved()).toEqual([1, 2, 3]);
  });
});

describe("WindowLog.open", () => {
  it("returns only the live rows and leaves the file holding just those", () => {
    writeFileSync(file, '{"at":1}\n{"at":2}\n{"at":3}\n');
    open(2);
    expect(held).toEqual([{ at: 2 }, { at: 3 }]);
    expect(saved()).toEqual([2, 3]);
  });

  it("keeps the live rows before one that a clock set back stamped too early", () => {
    writeFileSync(file, '{"at":5}\n{"at":6}\n{"at":1}\n{"at":7}\n');
    open(5);
    expect(held.map((row) => row.at)).toEqual([5, 6, 7]);
    expect(saved()).toEqual([5, 6, 7]);
  });

  it("does not let a half-written last line swallow the next append", () => {
    writeFileSync(file, '{"at":1}\n{"at":2');
    const log = open();
    record(log, 3);
    log.save();
    expect(readFileSync(file, "utf8")).toBe('{"at":1}\n{"at":3}\n');
  });

  it("sets a file it cannot read aside instead of overwriting it", () => {
    writeFileSync(file, '{"at":1}\n');
    failOnce(readFileSync);
    const log = open();
    record(log, 2);
    log.save();
    expect(saved()).toEqual([2]);
    expect(readFileSync(`${file}.failed`, "utf8")).toBe('{"at":1}\n');
  });

  it("adds to a file it can neither read nor set aside, and never replaces it", () => {
    writeFileSync(file, '{"at":1}\n');
    // A directory in the renamed file's place refuses the rename.
    mkdirSync(`${file}.failed`);
    failOnce(readFileSync);
    const log = open();
    expect(saved()).toEqual([1]);
    record(log, 2);
    log.save();
    vi.advanceTimersByTime(HOUR_MS);
    record(log, 3);
    log.save();
    expect(saved()).toEqual([1, 2, 3]);
  });
});

describe("migrateJsonArray", () => {
  const migrate = () => migrateJsonArray<Row>(legacyFile, file, (row) => row.at);

  function writeFiles(logged: number[], legacy: number[]): void {
    writeFileSync(file, logged.map((at) => `{"at":${at}}\n`).join(""));
    writeFileSync(legacyFile, JSON.stringify(legacy.map((at) => ({ at }))));
  }

  it("moves the rows into the log and deletes the older file", () => {
    writeFileSync(legacyFile, '[{"at":1},{"at":2}]');
    migrate();
    expect(saved()).toEqual([1, 2]);
    expect(existsSync(legacyFile)).toBe(false);
  });

  it("adds what an older version recorded after the log, and says what it skipped", () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    writeFiles([3, 4, 5], [4, 5, 6, 7]);
    migrate();
    expect(saved()).toEqual([3, 4, 5, 6, 7]);
    expect(log).toHaveBeenCalledExactlyOnceWith(expect.stringContaining("skipped 2 row(s)"));
  });

  it.each(["{}", "null", '{"at":null}'])("merges around a log row of %s", (bad) => {
    writeFiles([], [1, 3]);
    writeFileSync(file, `${bad}\n{"at":2}\n`);
    migrate();
    expect(saved()).toEqual([1, 2, 3]);
    expect(existsSync(legacyFile)).toBe(false);
  });

  it("skips a bad row in the older file rather than setting the file aside", () => {
    writeFileSync(legacyFile, '[{"at":1},null,{},{"at":2}]');
    migrate();
    expect(saved()).toEqual([1, 2]);
    expect(existsSync(`${legacyFile}.failed`)).toBe(false);
  });

  it("compares with all the log covers, not its last row, when a clock was set back", () => {
    writeFiles([5, 6, 1], [5, 6, 7]);
    migrate();
    expect(saved()).toEqual([5, 6, 1, 7]);
  });

  it("repeats nothing when the older file could not be deleted", () => {
    writeFileSync(legacyFile, '[{"at":1},{"at":2}]');
    failOnce(rmSync);
    migrate();
    expect(existsSync(legacyFile)).toBe(true);
    const log = open();
    record(log, 3);
    log.save();
    migrate();
    expect(saved()).toEqual([1, 2, 3]);
    expect(existsSync(legacyFile)).toBe(false);
  });

  it("recovers the rows on a later start when the log could not be written", () => {
    writeFileSync(legacyFile, '[{"at":1},{"at":2}]');
    // A directory in the temp file's place refuses the write.
    mkdirSync(`${file}.tmp`);
    migrate();
    rmSync(`${file}.tmp`, { recursive: true });
    const log = open();
    record(log, 3);
    log.save();
    migrate();
    expect(saved()).toEqual([1, 2, 3]);
    expect(existsSync(legacyFile)).toBe(false);
  });

  it("keeps both files when the log cannot be read", () => {
    writeFiles([1], [2]);
    failOnce(readFileSync);
    migrate();
    expect(saved()).toEqual([1]);
    expect(existsSync(legacyFile)).toBe(true);
  });

  it("sets an older file it cannot load aside, and leaves the log alone", () => {
    writeFiles([1], []);
    writeFileSync(legacyFile, "[{");
    migrate();
    expect(saved()).toEqual([1]);
    expect(readFileSync(`${legacyFile}.failed`, "utf8")).toBe("[{");
  });
});
