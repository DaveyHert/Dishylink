// Persistent per-minute energy store, dependency-free (JSON Lines append log).
//
// One line per *completed* wall-clock minute: { minute, wattSeconds, samples }.
// `minute` is epoch seconds at the minute's start. `samples` counts the
// per-second readings actually collected for that minute (≤60) — so gaps in
// collection show up as low sample counts rather than fabricated energy.
//
// Per-minute detail is kept for a rolling 12 months, which the uptime calendar
// reads day by day. Older minutes are not deleted: they are folded into one row
// per month (see MonthBucket) before the minutes go.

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
  foldSamplesToMinutes,
  foldMinutesToMonths,
  minuteRetentionStartSec,
  monthKeyOf,
  type MinuteBucket,
  type MonthBucket,
} from "../core/energyBuckets.ts";

// The fold primitives and bucket shapes are shared with the extension, so they
// live in core; re-exported here because this store and the historian have
// always reached for them by this name.
export { foldSamplesToMinutes, type MinuteBucket, type MonthBucket };

export class EnergyStore {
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
   * Fold minutes older than the retention start into monthly rows, then drop
   * them. Idempotent: a month already archived is not written twice.
   */
  compact(): number {
    const cutoffSec = minuteRetentionStartSec(new Date());
    // Nothing has expired on all but one day a month, and the oldest row says so.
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
    const notYetArchived = expired.filter((bucket) => !archived.has(monthKeyOf(bucket.minute)));
    const folded = foldMinutesToMonths(notYetArchived);
    // The minutes go only once their months are safely archived.
    const archivedNow = tryAppendJsonLines(
      this.monthlyPath,
      [...folded.values()].sort((a, b) => a.month - b.month),
    );
    return archivedNow && trySaveJsonLines(this.filePath, kept) ? expired.length : 0;
  }

  /** Archived monthly summaries, oldest first. Cheap: one row per month. */
  readMonths(): MonthBucket[] {
    return readJsonLines<MonthBucket>(this.monthlyPath).sort((a, b) => a.month - b.month);
  }

  /** Newest minute already persisted; incoming samples at/below this are ignored to avoid double-counting on restart. */
  get lastWrittenMinute(): number {
    return this.maxWrittenMinute;
  }

  /** False when it could not be saved, and the caller should offer it again. */
  append(bucket: MinuteBucket): boolean {
    if (!tryAppendJsonLines(this.filePath, [bucket])) return false;
    if (bucket.minute > this.maxWrittenMinute) this.maxWrittenMinute = bucket.minute;
    return true;
  }

  private readAll(): MinuteBucket[] {
    return readJsonLines<MinuteBucket>(this.filePath);
  }

  /** Persisted buckets whose minute falls in [startSec, endSec). */
  readRange(startSec: number, endSec: number): MinuteBucket[] {
    return readMinuteRange<MinuteBucket>(this.filePath, startSec, endSec);
  }
}
