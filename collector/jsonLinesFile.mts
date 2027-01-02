// The durability primitives every store on disk shares.
//
// Each store here keeps a JSON Lines log: one JSON object per line, appended as
// facts arrive and rewritten whole when rows expire. (The files carry the older
// `.ndjson` extension for the same format — newline-delimited JSON — and keep it,
// because renaming them would orphan the history the historian has recorded.)
//
// Duplicating this per store risks the failure mode where a torn-write fix in
// one store silently leaves the others broken.
//
// So the *mechanism* lives here and the *policy* stays with each store. What to
// retain, when to compact, whether a row is still current — those differ per
// store and are the interesting part. Reading lines and not losing them is not.
//
// Deliberately functions rather than a base class. The stores share no state
// shape: some hold every row in memory (alerts, events, thermal), some read
// through to disk on every query (client, radio, energy), and two keep a pending
// accumulator for the minute in progress. Inheritance would force one lifecycle
// onto all three and buy nothing.

import {
  appendFileSync,
  closeSync,
  constants as fsConstants,
  existsSync,
  fstatSync,
  fsyncSync,
  lstatSync,
  mkdirSync,
  openSync,
  readFileSync,
  readSync,
  renameSync,
  rmSync,
  statSync,
  truncateSync,
  writeSync,
} from "node:fs";
import { dirname } from "node:path";
import { recordSave } from "./saveFailures.mts";

/** Create the directory a store's file lives in. Called from constructors, so a
 *  first run on a clean machine writes into a path that already exists. */
export function ensureParentDirectory(filePath: string): void {
  mkdirSync(dirname(filePath), { recursive: true, mode: 0o700 });
}

function isObjectRow(value: unknown): boolean {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Every parseable row of a JSON Lines log, in file order.
 *
 * A missing file is an empty log, not an error: that is simply a store which has
 * not recorded anything yet. A line that does not parse is skipped rather than
 * fatal — a process killed mid-append leaves a torn final line, and discarding a
 * whole history over one bad tail would turn a crash into data loss.
 *
 * `isValidRow` is an optional guard for stores that can recognise a row too
 * malformed to use even though it parsed as JSON.
 */
export function readJsonLines<Row>(filePath: string, isValidRow?: (row: Row) => boolean): Row[] {
  if (!existsSync(filePath)) return [];
  const rows: Row[] = [];
  for (const line of readFileSync(filePath, "utf8").split("\n")) {
    if (!line) continue;
    try {
      const parsed = JSON.parse(line) as Row;
      if (!isObjectRow(parsed)) continue;
      if (!isValidRow || isValidRow(parsed)) rows.push(parsed);
    } catch {
      // Torn final line from a crash mid-write — skip it, keep the rest.
    }
  }
  return rows;
}

/** Files that were there but could not be read, so what they hold is not in memory. */
const unread = new Set<string>();

/** Mark an unreadable JSON snapshot so the next atomic save moves it aside to `.failed`. */
export function markUnread(filePath: string): void {
  unread.add(filePath);
}

/**
 * The log's rows for a store that holds them all in memory. A file that is there but
 * cannot be read gives none, and is moved aside before anything replaces it.
 */
export function loadJsonLines<Row>(filePath: string, isValidRow?: (row: Row) => boolean): Row[] {
  try {
    return readJsonLines(filePath, isValidRow);
  } catch (error) {
    unread.add(filePath);
    warnNotRead(filePath, error);
    return [];
  }
}

function warnNotRead(filePath: string, error: unknown): void {
  console.warn(`[historian] ${filePath} not read: ${(error as Error).message}`);
}

const HEAD_BYTES = 8 * 1024;
const TAIL_CHUNK_BYTES = 64 * 1024;
const NEWLINE = 0x0a;

/**
 * The rows of a JSON Lines log newest first, read from the end of the file only as
 * far back as the caller keeps asking.
 *
 * For logs that hold a year and are asked about an hour. Reading one whole cost the
 * dashboard's latency tile most of a second and several hundred megabytes every
 * refresh by December, on the thread that also serves the window.
 *
 * Torn lines are skipped for the reason `readJsonLines` gives. Split on the newline
 * byte rather than on decoded text, since a chunk can begin inside a character.
 */
export function* readJsonLinesNewestFirst<Row>(filePath: string): Generator<Row> {
  const file = openToRead(filePath);
  if (file === null) return;
  try {
    let position = fstatSync(file).size;
    // The front of the line whose start lies in a chunk not read yet.
    let partial: Buffer = Buffer.alloc(0);
    while (position > 0) {
      const length = Math.min(TAIL_CHUNK_BYTES, position);
      position -= length;
      const chunk = Buffer.alloc(length);
      readSync(file, chunk, 0, length, position);
      const bytes = Buffer.concat([chunk, partial]);
      let lineEnd = bytes.length;
      for (
        let newline = bytes.lastIndexOf(NEWLINE);
        newline !== -1;
        newline = newline === 0 ? -1 : bytes.lastIndexOf(NEWLINE, newline - 1)
      ) {
        yield* parseRow<Row>(bytes.toString("utf8", newline + 1, lineEnd));
        lineEnd = newline;
      }
      partial = bytes.subarray(0, lineEnd);
    }
    yield* parseRow<Row>(partial.toString("utf8"));
  } catch (error) {
    warnNotRead(filePath, error);
  } finally {
    closeSync(file);
  }
}

/** Null when there is no file, or it cannot be opened. */
function openToRead(filePath: string): number | null {
  if (!existsSync(filePath)) return null;
  try {
    return openSync(filePath, "r");
  } catch (error) {
    warnNotRead(filePath, error);
    return null;
  }
}

/** The line's row, or nothing for a blank, torn, or non-object one. */
function parseRow<Row>(line: string): Row[] {
  if (!line) return [];
  try {
    const parsed = JSON.parse(line) as Row;
    return isObjectRow(parsed) ? [parsed] : [];
  } catch {
    return [];
  }
}

/**
 * Rows of a minute log whose minute falls in [startSec, endSec), oldest first.
 *
 * Stops at the first row before the range, which is sound because these logs only
 * ever grow forwards: a store appends a minute only when it is later than every
 * minute it has written.
 */
export function readMinuteRange<Row extends { minute: number }>(
  filePath: string,
  startSec: number,
  endSec: number,
): Row[] {
  const rows: Row[] = [];
  for (const row of readJsonLinesNewestFirst<Row>(filePath)) {
    if (typeof row.minute !== "number" || !Number.isFinite(row.minute)) continue;
    if (row.minute < startSec) break;
    if (row.minute < endSec) rows.push(row);
  }
  return rows.reverse();
}

/** The newest minute in a minute log, or -1 when it holds none. */
export function newestMinute(filePath: string): number {
  for (const row of readJsonLinesNewestFirst<{ minute: number }>(filePath)) {
    if (typeof row.minute === "number" && Number.isFinite(row.minute)) return row.minute;
  }
  return -1;
}

/** The oldest minute in a minute log, or null when its head holds no row — the one
 *  thing compaction has to know before it is worth reading the rest. */
export function oldestMinute(filePath: string): number | null {
  const file = openToRead(filePath);
  if (file === null) return null;
  try {
    const head = Buffer.alloc(HEAD_BYTES);
    const length = readSync(file, head, 0, HEAD_BYTES, 0);
    // A line cut off by the end of the read fails to parse, like any torn one.
    for (const line of head.toString("utf8", 0, length).split("\n"))
      for (const row of parseRow<{ minute: number }>(line)) {
        if (typeof row.minute === "number" && Number.isFinite(row.minute)) return row.minute;
      }
    return null;
  } catch (error) {
    warnNotRead(filePath, error);
    return null;
  } finally {
    closeSync(file);
  }
}

/**
 * Replace a log with exactly these rows, atomically.
 *
 * The write goes to a unique sibling temp file, is fsynced, and is renamed over
 * the target, because rename within a filesystem is atomic: a reader sees either
 * the whole old file or the whole new one, never a half-written log. The historian
 * is killed by launchd on every restart, so this is not a theoretical concern.
 *
 * An empty log is written as an empty file rather than a lone newline — readers
 * skip blank lines either way, but zero bytes is the honest representation of
 * "nothing recorded".
 */
export function writeJsonLinesAtomically<Row>(filePath: string, rows: readonly Row[]): void {
  const body = rows.map((row) => JSON.stringify(row)).join("\n");
  replaceFileAtomically(filePath, body ? body + "\n" : "");
}

/** If an existing log ends without a newline (a torn final line from an earlier
 *  crash), prefix our append with `\n` so the new valid JSON row is never glued
 *  onto the torn fragment and lost. */
function needsLeadingNewline(filePath: string): boolean {
  let fd: number | null = null;
  try {
    if (!existsSync(filePath)) return false;
    fd = openSync(filePath, "r");
    const size = fstatSync(fd).size;
    if (size === 0) return false;
    const tail = Buffer.alloc(1);
    readSync(fd, tail, 0, 1, size - 1);
    return tail[0] !== NEWLINE;
  } catch {
    return false;
  } finally {
    if (fd !== null) closeSync(fd);
  }
}

/** Add rows to the end of a log. Nothing to add is not a write: an idle poll
 *  should not touch the disk at all. */
export function appendJsonLines<Row>(filePath: string, rows: readonly Row[]): void {
  if (rows.length === 0) return;
  const prefix = needsLeadingNewline(filePath) ? "\n" : "";
  const lines = prefix + rows.map((row) => JSON.stringify(row)).join("\n") + "\n";
  recordSave(filePath, () => appendFileSync(filePath, lines, { mode: 0o600 }));
}

/**
 * The two writes above for a store that can keep its rows and save them later. They
 * report a failure instead of throwing it: the recorder runs inside the desktop app,
 * where an uncaught error from one locked file or a full disk ends the whole app.
 */
export function trySaveJsonLines<Row>(filePath: string, rows: readonly Row[]): boolean {
  try {
    writeJsonLinesAtomically(filePath, rows);
    return true;
  } catch (error) {
    warnNotSaved(filePath, error);
    return false;
  }
}

/** Adds every row or none, so a caller can offer the same rows again. */
export function tryAppendJsonLines<Row>(filePath: string, rows: readonly Row[]): boolean {
  if (rows.length === 0) return true;
  let sizeBefore: number;
  try {
    sizeBefore = existsSync(filePath) ? statSync(filePath).size : 0;
  } catch (error) {
    warnNotSaved(filePath, error);
    return false;
  }
  try {
    appendJsonLines(filePath, rows);
    return true;
  } catch (error) {
    try {
      // A full disk can take the first few rows and part of the next.
      truncateSync(filePath, sizeBefore);
    } catch {
      // a file that cannot be written took nothing
    }
    warnNotSaved(filePath, error);
    return false;
  }
}

function warnNotSaved(filePath: string, error: unknown): void {
  console.warn(`[historian] ${filePath} not saved: ${(error as Error).message}`);
}

/**
 * The same atomic replace for stores holding one JSON document rather than a
 * row-per-line log: the device totals, the device groups and the metering rules.
 */
export function writeJsonAtomically(filePath: string, value: unknown): void {
  replaceFileAtomically(filePath, JSON.stringify(value));
}

function openFlagsForAtomicTemp(): number {
  const noFollow = typeof fsConstants.O_NOFOLLOW === "number" ? fsConstants.O_NOFOLLOW : 0;
  return fsConstants.O_CREAT | fsConstants.O_WRONLY | fsConstants.O_TRUNC | noFollow;
}

/** Write to a sibling temp file with O_NOFOLLOW + mode 0o600 + fsync, then rename
 *  it over the target. A failure takes the temp file with it: on a full disk, a
 *  partial one would hold the space that every other store needs for its next append. */
function replaceFileAtomically(filePath: string, contents: string): void {
  const temporaryPath = `${filePath}.tmp`;
  recordSave(filePath, () => {
    let fd: number | null = null;
    let opened = false;
    try {
      if (existsSync(temporaryPath) && lstatSync(temporaryPath).isSymbolicLink()) {
        throw new Error(`refusing to follow symlink at ${temporaryPath}`);
      }
      fd = openSync(temporaryPath, openFlagsForAtomicTemp(), 0o600);
      opened = true;
      const buffer = Buffer.from(contents, "utf8");
      let written = 0;
      while (written < buffer.length) {
        written += writeSync(fd, buffer, written, buffer.length - written);
      }
      fsyncSync(fd);
      closeSync(fd);
      fd = null;
      if (unread.has(filePath)) {
        const failedPath = existsSync(`${filePath}.failed`)
          ? `${filePath}.${Date.now()}.failed`
          : `${filePath}.failed`;
        renameSync(filePath, failedPath);
        unread.delete(filePath);
      }
      renameSync(temporaryPath, filePath);
    } catch (error) {
      if (fd !== null) {
        try {
          closeSync(fd);
        } catch {
          // ignore close error during cleanup
        }
      }
      if (opened) {
        try {
          rmSync(temporaryPath, { force: true });
        } catch {
          // the failure worth reporting is the one that led here
        }
      }
      throw error;
    }
  });
}
