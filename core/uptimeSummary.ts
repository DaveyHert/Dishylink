// Uptime from the recorder's outage reports and the seconds it actually
// recorded each day: a 12-month calendar, and figures for the last 30 days.
//
// An outage is a starlinkOutage: the dish answered and said its link was down.
// While the dish does not answer, nothing is known about it — this machine may
// be asleep or off the network, or the dish's power may be off — so a silence
// is totalled apart and never treated as downtime. Before the report history is
// complete, a day's outages are unknown, not zero.

import type { OutageReport } from "./postmortem";

export type DayQuality =
  "none" | "noHistory" | "unreachable" | "perfect" | "good" | "degraded" | "poor";

/** One day of recording, as `/api/energy?range=365d` returns its buckets. */
export interface CoverageDay {
  /** Day start in the recorder's timezone, epoch seconds. */
  t: number;
  sampledSeconds: number;
  /** The day's length, or the part of it that has passed for today. */
  expectedSeconds: number;
}

export interface UptimeDay {
  startMs: number;
  endMs: number;
  recordedMs: number;
  outageMs: number;
  outageCount: number;
  unreachableMs: number;
  quality: DayQuality;
}

export interface UptimeSummary {
  days: UptimeDay[];
  /** Where the figures below start: 30 days back, or later when the report
   *  history is younger. Null when no day in that span is known. */
  statsFromMs: number | null;
  uptimeFraction: number | null;
  outageCount: number;
  outageMs: number;
  /** Time up between outages, per outage. */
  mtbfMs: number | null;
  /** Average outage length. */
  mttrMs: number | null;
  /** Silences not counted against Starlink. */
  unreachableMs: number;
}

export const STATS_DAYS = 30;
const GOOD_LIMIT_MS = 60_000;
const DEGRADED_LIMIT_MS = 10 * 60_000;

function overlapMs(startMs: number, endMs: number, fromMs: number, toMs: number): number {
  return Math.max(0, Math.min(endMs, toMs) - Math.max(startMs, fromMs));
}

/**
 * The span a silence counts for: only the time this host was awake and failing
 * to reach the dish, not hours it slept through. When within the silence those
 * seconds fell is not kept, so they sit just before the reply that ended it. A
 * report without the figure (written before it was tracked, or by a recorder
 * restarted mid-silence) counts none of it rather than all of it.
 */
function countedSpan(report: OutageReport): { startMs: number; endMs: number } {
  return {
    startMs: Math.max(report.startMs, report.endMs - (report.watchedMs ?? 0)),
    endMs: report.endMs,
  };
}

/**
 * Drops the dish was in on purpose or by circumstance, not by a fault of
 * Starlink's: starting up (after a power cut as often as an update — the log
 * cannot tell them apart), a scheduled sleep, or being stowed.
 */
const NOT_STARLINK_CAUSES: ReadonlySet<string> = new Set(["BOOTING", "SLEEPING", "STOWED"]);

/** Whether a report counts against Starlink. */
export function isOutage(report: OutageReport): boolean {
  return (
    report.source === "starlinkOutage" &&
    (report.cause === null || !NOT_STARLINK_CAUSES.has(report.cause))
  );
}

function qualityOf(
  known: boolean,
  recordedMs: number,
  outageMs: number,
  unreachableMs: number,
): DayQuality {
  if (!known) return "noHistory";
  if (outageMs === 0) {
    if (recordedMs > 0) return "perfect";
    return unreachableMs > 0 ? "unreachable" : "none";
  }
  if (outageMs < GOOD_LIMIT_MS) return "good";
  if (outageMs <= DEGRADED_LIMIT_MS) return "degraded";
  return "poor";
}

/**
 * Days are bounded by the recorder's own bucket starts rather than by midnight
 * here, so a browser in another timezone than the recorder (a Docker container
 * on UTC) still splits outages along the days the coverage was counted in.
 */
export function buildUptimeSummary(
  reports: readonly OutageReport[],
  coverage: readonly CoverageDay[],
  historySinceMs: number,
): UptimeSummary {
  const outages = reports.filter(isOutage);
  const silences = reports.filter((report) => report.source === "dishUnreachable").map(countedSpan);

  const days = [...coverage]
    .sort((a, b) => a.t - b.t)
    .map((day): UptimeDay => {
      const startMs = day.t * 1000;
      const endMs = startMs + day.expectedSeconds * 1000;
      const recordedMs = day.sampledSeconds * 1000;
      let outageMs = 0;
      let outageCount = 0;
      for (const outage of outages) {
        const share = overlapMs(outage.startMs, outage.endMs, startMs, endMs);
        if (share === 0) continue;
        outageMs += share;
        outageCount += 1;
      }
      const unreachableMs = silences.reduce(
        (sum, report) => sum + overlapMs(report.startMs, report.endMs, startMs, endMs),
        0,
      );
      const known = endMs > historySinceMs;
      return {
        startMs,
        endMs,
        recordedMs,
        outageMs,
        outageCount,
        unreachableMs,
        quality: qualityOf(known, recordedMs, outageMs, unreachableMs),
      };
    });

  const statsDays = days.slice(-STATS_DAYS).filter((day) => day.quality !== "noHistory");
  if (statsDays.length === 0) {
    return {
      days,
      statsFromMs: null,
      uptimeFraction: null,
      outageCount: 0,
      outageMs: 0,
      mtbfMs: null,
      mttrMs: null,
      unreachableMs: 0,
    };
  }

  const fromMs = Math.max(statsDays[0].startMs, historySinceMs);
  const toMs = statsDays[statsDays.length - 1].endMs;
  let outageCount = 0;
  let outageMs = 0;
  for (const outage of outages) {
    const share = overlapMs(outage.startMs, outage.endMs, fromMs, toMs);
    if (share === 0) continue;
    outageCount += 1;
    outageMs += share;
  }
  // An outage happens while the dish answers, so its time is inside the recorded time.
  const recordedMs = statsDays.reduce((sum, day) => sum + day.recordedMs, 0);
  const upMs = Math.max(0, recordedMs - outageMs);

  return {
    days,
    statsFromMs: fromMs,
    uptimeFraction: recordedMs > 0 ? upMs / recordedMs : null,
    outageCount,
    outageMs,
    mtbfMs: outageCount > 0 ? upMs / outageCount : null,
    mttrMs: outageCount > 0 ? outageMs / outageCount : null,
    unreachableMs: silences.reduce(
      (sum, report) => sum + overlapMs(report.startMs, report.endMs, fromMs, toMs),
      0,
    ),
  };
}

/**
 * Noon of a day, for reading its date, weekday and month in the browser. The
 * day's start is midnight where the recorder runs; a browser in another
 * timezone (a Docker container on UTC) would read that midnight as the evening
 * before, while noon stays on the same date for any offset under 12 hours.
 */
export function dayNoonMs(day: Pick<UptimeDay, "startMs">): number {
  return day.startMs + 12 * 3_600_000;
}

/** The reports touching one day, both kinds, earliest first. */
export function reportsOnDay(
  reports: readonly OutageReport[],
  day: Pick<UptimeDay, "startMs" | "endMs">,
): OutageReport[] {
  return reports
    .filter((report) => overlapMs(report.startMs, report.endMs, day.startMs, day.endMs) > 0)
    .sort((a, b) => a.startMs - b.startMs);
}
