// The end-first reads stand in for reading a whole log, so what they must never do
// is answer differently from one.

import {
  appendFileSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  newestMinute,
  oldestMinute,
  readJsonLines,
  readJsonLinesNewestFirst,
  readMinuteRange,
  writeJsonAtomically,
  writeJsonLinesAtomically,
} from "./jsonLinesFile.mts";

let dir: string;
let file: string;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "jsonlines-"));
  file = join(dir, "log.ndjson");
});

afterEach(() => {
  rmSync(dir, { recursive: true, force: true });
});

interface Row {
  minute: number;
  note: string;
}

/** Several read chunks long, with multi-byte text and uneven lines, so chunk
 *  boundaries fall inside characters as well as between rows. */
function writeLog(count: number): Row[] {
  const rows = Array.from({ length: count }, (_, index) => ({
    minute: index * 60,
    note: "é🛰".repeat(index % 23),
  }));
  writeFileSync(file, rows.map((row) => JSON.stringify(row)).join("\n") + "\n");
  return rows;
}

describe("readJsonLinesNewestFirst", () => {
  it("yields exactly what a whole read does, reversed", () => {
    writeLog(5_000);
    expect([...readJsonLinesNewestFirst<Row>(file)]).toEqual(readJsonLines<Row>(file).reverse());
  });

  it("reads a line longer than a chunk", () => {
    const rows = [
      { minute: 0, note: "x".repeat(200_000) },
      { minute: 60, note: "y" },
    ];
    writeFileSync(file, rows.map((row) => JSON.stringify(row)).join("\n"));
    expect([...readJsonLinesNewestFirst<Row>(file)]).toEqual([...rows].reverse());
  });

  it("skips a torn final line and treats a missing or empty file as no rows", () => {
    expect([...readJsonLinesNewestFirst<Row>(file)]).toEqual([]);
    writeFileSync(file, "");
    expect([...readJsonLinesNewestFirst<Row>(file)]).toEqual([]);
    const rows = writeLog(3);
    appendFileSync(file, '{"minute":180,"no');
    expect([...readJsonLinesNewestFirst<Row>(file)]).toEqual([...rows].reverse());
  });
});

describe("minute logs", () => {
  it("returns the half-open range, oldest first", () => {
    const rows = writeLog(5_000);
    for (const [start, end] of [
      [0, 300_000],
      [120_000, 180_060],
      [299_940, 400_000],
      [400_000, 500_000],
    ])
      expect(readMinuteRange<Row>(file, start, end)).toEqual(
        rows.filter((row) => row.minute >= start && row.minute < end),
      );
  });

  it("knows its first and last minute", () => {
    expect(newestMinute(file)).toBe(-1);
    expect(oldestMinute(file)).toBeNull();
    writeLog(5_000);
    expect(oldestMinute(file)).toBe(0);
    expect(newestMinute(file)).toBe(4_999 * 60);
  });
});

describe("atomic replaces", () => {
  it("leave no temp file behind when they fail", () => {
    // A directory in the target's place refuses the rename, once the temp file is written.
    mkdirSync(file);
    expect(() => writeJsonLinesAtomically(file, [{ minute: 0 }])).toThrow();
    expect(() => writeJsonAtomically(file, {})).toThrow();
    expect(readdirSync(dir)).toEqual(["log.ndjson"]);
  });
});
