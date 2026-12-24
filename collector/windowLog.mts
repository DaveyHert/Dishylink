// The file behind a rolling window of samples held in memory.
//
// New rows are appended, so what reaches the disk is what is new rather than the
// whole window again. Rows that have aged out stay in the file until the next trim,
// which replaces it with the window as memory holds it. The trim interval is the one
// trade-off: a longer one writes less and leaves a larger file between trims.

import { existsSync, readFileSync, renameSync, rmSync } from "node:fs";
import {
  appendJsonLines,
  ensureParentDirectory,
  readJsonLines,
  writeJsonLinesAtomically,
} from "./jsonLinesFile.mts";

const TRIM_EVERY_MS = 3_600_000;

export class WindowLog<Row> {
  private unsaved: Row[] = [];
  /** On the monotonic clock: a corrected system clock must not postpone a trim. */
  private trimDueMs = 0;
  /** The file may end mid-line, so it has to be replaced before it is appended to. */
  private torn = true;
  /** The file holds rows that could not be read, so it must not be replaced in place. */
  private unread = false;

  constructor(
    private readonly filePath: string,
    /** Everything the window holds now, oldest first — what a trim keeps. */
    private readonly windowRows: () => Row[],
  ) {
    ensureParentDirectory(filePath);
  }

  /** The saved rows still inside the window, in file order. Leaves the file holding
   *  exactly those, which also ends a line that a crash left half-written. */
  open(isLive: (row: Row) => boolean): Row[] {
    let rows: Row[] = [];
    try {
      rows = readJsonLines<Row>(this.filePath, isLive);
    } catch (error) {
      warn(this.filePath, "not loaded", error);
      this.unread = true;
      // Should it have to stay where it is, new rows go after what it holds.
      this.torn = false;
    }
    this.replaceWith(rows);
    return rows;
  }

  /** Queue rows just added to the window for the next save. */
  add(rows: readonly Row[]): void {
    for (const row of rows) this.unsaved.push(row);
  }

  /** Append what is new, or trim when that is due. A trim that fails stays due, and
   *  the new rows are appended meanwhile. */
  save(): void {
    const unsaved = this.unsaved;
    this.unsaved = [];
    if (this.torn || performance.now() >= this.trimDueMs) {
      if (this.replaceWith(this.windowRows())) return;
    }
    if (this.torn) return;
    try {
      appendJsonLines(this.filePath, unsaved);
    } catch (error) {
      // Part of it may have landed. The window still holds these rows, and the next
      // save writes all of it.
      this.torn = true;
      warn(this.filePath, "not saved", error);
    }
  }

  private replaceWith(rows: Row[]): boolean {
    if (this.unread && !setAside(this.filePath)) return false;
    this.unread = false;
    try {
      writeJsonLinesAtomically(this.filePath, rows);
    } catch (error) {
      warn(this.filePath, "not trimmed", error);
      return false;
    }
    this.torn = false;
    this.trimDueMs = performance.now() + TRIM_EVERY_MS;
    return true;
  }
}

/**
 * Move the rows that releases up to 1.4.0 kept as one JSON array into the log. Run
 * before the log is opened.
 *
 * The log may already hold rows: a return from an older version leaves newer ones in
 * the array, and an array that could not be moved or deleted last time holds older or
 * the same ones. So the array adds only what lies outside the time the log covers.
 * What lies inside is taken to be in the log already, so a gap there is not filled.
 */
export function migrateJsonArray<Row>(
  legacyPath: string,
  logPath: string,
  timeOf: (row: Row) => number,
): void {
  if (!existsSync(legacyPath)) return;
  const hasTime = (row: Row | null) => row !== null && Number.isFinite(timeOf(row));
  let logged: Row[];
  try {
    logged = readJsonLines<Row>(logPath, hasTime);
  } catch {
    // Opening the log reports this and sets it aside. The array waits for the next start.
    return;
  }
  let older: Row[];
  try {
    older = (JSON.parse(readFileSync(legacyPath, "utf8")) as Row[]).filter(hasTime);
  } catch (error) {
    warn(legacyPath, "not loaded", error);
    setAside(legacyPath);
    return;
  }
  const times = logged.map(timeOf);
  const first = times.reduce((a, b) => Math.min(a, b), Infinity);
  const last = times.reduce((a, b) => Math.max(a, b), first);
  const before = older.filter((row) => timeOf(row) < first);
  const after = older.filter((row) => timeOf(row) > last);
  const skipped = older.length - before.length - after.length;
  if (skipped > 0)
    console.log(`[historian] ${legacyPath}: skipped ${skipped} row(s) from a time the log covers`);
  try {
    writeJsonLinesAtomically(logPath, [...before, ...logged, ...after]);
  } catch (error) {
    return warn(logPath, "not written, older file kept", error);
  }
  try {
    rmSync(legacyPath);
  } catch (error) {
    warn(legacyPath, "not deleted", error);
  }
}

/** Rename a file that could not be loaded, so that nothing overwrites or deletes it.
 *  False when it is still in place. */
function setAside(filePath: string): boolean {
  try {
    renameSync(filePath, `${filePath}.failed`);
    return true;
  } catch (error) {
    warn(filePath, "not set aside", error);
    return false;
  }
}

function warn(filePath: string, problem: string, error: unknown): void {
  console.warn(`[historian] ${filePath} ${problem}: ${(error as Error).message}`);
}
