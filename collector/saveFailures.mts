// Which files the recorder currently cannot write, and why.
//
// Kept below the stores, around the writes themselves, so a store cannot fail to save
// without it being known here: a store that handles its own error would otherwise be
// the only thing that ever heard of it.

/** Why, as far as the user can act on it. */
export type UnsavedReason = "diskFull" | "refused";

export interface UnsavedFile {
  filePath: string;
  reason: UnsavedReason;
  /** The system's own words, for a log. */
  message: string;
}

/** Refusals closer together than this can be a virus scanner holding the file for a
 *  moment. Under the minute between saves, so the second save settles it. */
const REPORT_AFTER_MS = 30_000;

/** Times are on the monotonic clock, which a corrected system clock does not move. */
const failing = new Map<string, UnsavedFile & { firstMs: number; latestMs: number }>();

/** Run a write, remembering how it went. Throws what the write throws. */
export function recordSave(filePath: string, write: () => void): void {
  try {
    write();
  } catch (error) {
    const { code, message } = error as NodeJS.ErrnoException;
    const nowMs = performance.now();
    failing.set(filePath, {
      filePath,
      reason: code === "ENOSPC" || code === "EDQUOT" ? "diskFull" : "refused",
      message,
      firstMs: failing.get(filePath)?.firstMs ?? nowMs,
      latestMs: nowMs,
    });
    throw error;
  }
  failing.delete(filePath);
}

/** The file that has gone unsaved longest, or null when nothing is. */
export function unsavedFile(): UnsavedFile | null {
  for (const { firstMs, latestMs, ...file } of failing.values())
    if (latestMs - firstMs >= REPORT_AFTER_MS) return file;
  return null;
}

/** Whether any write's last attempt failed, including one too recent to report. */
export function anySaveFailing(): boolean {
  return failing.size > 0;
}
