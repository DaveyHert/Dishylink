// Persistent per-minute latency store, dependency-free (JSON Lines append log).
//
// One line per *completed* wall-clock minute holding that minute's latency
// histogram and sums (see core/latencyBuckets). Mirrors the energy store's
// shape and lifecycle: current-year minutes in detail, older minutes folded
// into one row per month before the minutes go, so a year of latency quality
// stays answerable without re-fetching the dish.
//
// Retention follows the calendar, the way Starlink's own usage page does:
// per-minute detail for the current year only. Older minutes are not deleted —
// they are folded into one row per month before the minutes go. A year of
// minutes is ~525k lines; the rollup answers "how was March?" with one.

import {
  ensureParentDirectory,
  newestMinute,
  oldestMinute,
  readJsonLines,
  readMinuteRange,
  tryAppendJsonLines,
  trySaveJsonLines,
} from "./jsonLinesFile.mts";
import {
  foldLatencyMinutesToMonths,
  latencyMonthKeyOf,
  latencyYearStartSec,
  addLatencyMonthBucket,
  type LatencyMinuteBucket,
  type LatencyMonthBucket,
} from "../core/latencyBuckets.ts";

// The fold primitives and bucket shapes are shared with the extension, so they
// live in core; re-exported here because this store and the historian have
// always reached for them by this name.
export {
  foldLatencyMinutesToMonths,
  latencyMonthKeyOf,
  latencyYearStartSec,
  addLatencyMonthBucket,
  type LatencyMinuteBucket,
  type LatencyMonthBucket,
};

export class LatencyStore {
  private maxWrittenMinute = -1;
  /** Sibling log holding one row per archived month. */
  private readonly monthlyPath: string;

  constructor(private readonly filePath: string) {
    this.monthlyPath = filePath.replace(/\.ndjson$/, "") + "-monthly.ndjson";
    ensureParentDirectory(filePath);
    this.compact();
    this.maxWrittenMinute = newestMinute(filePath);
  }

  /**
   * Keep per-minute detail for the current calendar year (and at least the last
   * 12 weeks across a year boundary so rolling day/week views do not lose late
   * December on Jan 1); fold everything older into monthly rows first.
   */
  compact(): number {
    const now = new Date();
    const twelveWeeksAgoSec = Math.floor(now.getTime() / 1000) - 12 * 7 * 86_400;
    const cutoffSec = Math.min(latencyYearStartSec(now), twelveWeeksAgoSec);
    // Nothing has expired on all but one day a year, and the oldest row says so.
    const oldest = oldestMinute(this.filePath);
    if (oldest !== null && oldest >= cutoffSec) return 0;
    try {
      return this.foldExpired(cutoffSec);
    } catch (error) {
      // A log that cannot be read is left as it is: folding without the archived
      // months in hand would archive them twice.
      console.warn(`[historian] ${this.filePath} not compacted: ${(error as Error).message}`);
      return 0;
    }
  }

  private foldExpired(cutoffSec: number): number {
    const all = this.readAll();
    const kept = all.filter((bucket) => bucket.minute >= cutoffSec);
    const expired = all.filter((bucket) => bucket.minute < cutoffSec);
    if (expired.length === 0) return 0;

    // Already-archived months are excluded before folding, not after: this log
    // is append-only, so a month written twice would read back as two rows
    // instead of one.
    const archived = new Set(this.readMonths().map((row) => row.month));
    const notYetArchived = expired.filter(
      (bucket) => !archived.has(latencyMonthKeyOf(bucket.minute)),
    );
    const folded = foldLatencyMinutesToMonths(notYetArchived);
    // The minutes go only once their months are safely archived.
    const archivedNow = tryAppendJsonLines(
      this.monthlyPath,
      [...folded.values()].sort((a, b) => a.month - b.month),
    );
    return archivedNow && trySaveJsonLines(this.filePath, kept) ? expired.length : 0;
  }

  /** Archived monthly summaries, oldest first. Cheap: one row per month. */
  readMonths(): LatencyMonthBucket[] {
    return readJsonLines<LatencyMonthBucket>(this.monthlyPath).sort((a, b) => a.month - b.month);
  }

  /** Newest minute already persisted; incoming samples at/below this are ignored to avoid double-counting on restart. */
  get lastWrittenMinute(): number {
    return this.maxWrittenMinute;
  }

  /** False when it could not be saved, and the caller should offer it again. */
  append(bucket: LatencyMinuteBucket): boolean {
    if (!tryAppendJsonLines(this.filePath, [bucket])) return false;
    if (bucket.minute > this.maxWrittenMinute) this.maxWrittenMinute = bucket.minute;
    return true;
  }

  private readAll(): LatencyMinuteBucket[] {
    return readJsonLines<LatencyMinuteBucket>(this.filePath);
  }

  /** Persisted buckets whose minute falls in [startSec, endSec). */
  readRange(startSec: number, endSec: number): LatencyMinuteBucket[] {
    return readMinuteRange<LatencyMinuteBucket>(this.filePath, startSec, endSec);
  }
}
