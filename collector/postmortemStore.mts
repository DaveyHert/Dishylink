// Durable log of auto-generated outage post-mortem reports.
//
// One line per ended outage, written the moment the recorder sees the outage
// end. Reports are few (a healthy setup produces none for weeks), so this keeps
// the whole log in memory and rewrites the file on change — same shape as
// eventStore, whose 48-hour window this intentionally outlives: a report is a
// self-contained, shareable artifact, so it stays reachable (and copyable) long
// after the events panel has rolled past the outage that produced it.

import { readFileSync } from "node:fs";
import {
  ensureParentDirectory,
  loadJsonLines,
  trySaveJsonLines,
  writeJsonAtomically,
} from "./jsonLinesFile.mts";
import {
  initialReportHistorySinceMs,
  REPORT_RETENTION_MS as RETENTION_MS,
  type OutageReport,
} from "../core/postmortem.ts";

export class PostmortemStore {
  private reports = new Map<string, OutageReport>();
  private unsaved = false;
  /** From when this log holds every report, kept beside it once decided. */
  readonly historySinceMs: number;

  constructor(private readonly filePath: string) {
    ensureParentDirectory(filePath);
    for (const report of loadJsonLines<OutageReport>(
      filePath,
      (row) =>
        typeof row.id === "string" && typeof row.endMs === "number" && Number.isFinite(row.endMs),
    )) {
      this.reports.set(report.id, report);
    }
    const sincePath = filePath.replace(/\.ndjson$/, "") + "-since.json";
    let since: number | null = null;
    try {
      const stored = (JSON.parse(readFileSync(sincePath, "utf8")) as { sinceMs?: unknown }).sinceMs;
      if (typeof stored === "number" && Number.isFinite(stored)) since = stored;
    } catch {
      // first run with this file
    }
    if (since === null) {
      since = initialReportHistorySinceMs(Date.now(), this.reports.size > 0);
      try {
        writeJsonAtomically(sincePath, { sinceMs: since });
      } catch (error) {
        // The next start decides it again.
        console.warn(`[historian] ${sincePath} not saved: ${(error as Error).message}`);
      }
    }
    this.historySinceMs = since;
  }

  private flush(): void {
    const cutoffMs = Date.now() - RETENTION_MS;
    for (const [id, report] of this.reports) {
      if (report.endMs < cutoffMs) this.reports.delete(id);
    }
    // Oldest first on disk, so the log reads chronologically.
    const ordered = [...this.reports.values()].sort((a, b) => a.endMs - b.endMs);
    this.unsaved = !trySaveJsonLines(this.filePath, ordered);
  }

  /** Try again after a save that failed. */
  saveIfPending(): void {
    if (this.unsaved) this.flush();
  }

  /**
   * Persist a report. Returns whether it was new; an episode can only close
   * once, so a second add for the same id is a regeneration bug, not an update —
   * the first frozen report stands.
   */
  add(report: OutageReport): boolean {
    if (this.reports.has(report.id)) return false;
    this.reports.set(report.id, report);
    this.flush();
    return true;
  }

  /**
   * Reports newest-first, ended within `windowMs`. The window is applied here
   * as well as in flush: flush only runs when a report is added, so a quiet
   * stretch would otherwise serve rows past retention.
   */
  all(windowMs: number = RETENTION_MS): OutageReport[] {
    const cutoffMs = Date.now() - Math.min(windowMs, RETENTION_MS);
    return [...this.reports.values()]
      .filter((report) => report.endMs >= cutoffMs)
      .sort((a, b) => b.endMs - a.endMs);
  }
}
