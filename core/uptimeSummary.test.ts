import { describe, expect, it } from "vitest";
import { buildUptimeSummary, reportsOnDay, type CoverageDay } from "./uptimeSummary";
import type { OutageReport, OutageSourceKey } from "./postmortem";

const HOUR = 3_600_000;
const DAY = 24 * HOUR;
const DAY_SEC = DAY / 1000;
// Day starts in epoch seconds, as the recorder's coverage buckets give them.
const FIRST_DAY_SEC = Date.UTC(2026, 10, 1) / 1000;
// History complete from before any test day, unless a test says otherwise.
const ALL_KNOWN = 0;

function report(
  startMs: number,
  endMs: number,
  source: OutageSourceKey = "starlinkOutage",
  extra: Partial<OutageReport> = {},
): OutageReport {
  return {
    id: `system:${source}:${startMs}`,
    source,
    startMs,
    endMs,
    durationMs: endMs - startMs,
    cause: null,
    beforeDrop: {
      windowStartMs: startMs - 300_000,
      windowEndMs: startMs,
      coverageSeconds: 0,
      latencyAvgMs: null,
      downlinkAvgBps: null,
      uplinkAvgBps: null,
      dropRateAvg: null,
      heaterActive: false,
      source: "samples",
    },
    thermal: [],
    generatedAtMs: endMs,
    ...extra,
  };
}

/** `count` whole days, each recorded for `recordedSeconds`. */
function coverage(count: number, recordedSeconds = DAY_SEC): CoverageDay[] {
  return Array.from({ length: count }, (_, index) => ({
    t: FIRST_DAY_SEC + index * DAY_SEC,
    sampledSeconds: recordedSeconds,
    expectedSeconds: DAY_SEC,
  }));
}

const dayStartMs = (index: number) => (FIRST_DAY_SEC + index * DAY_SEC) * 1000;

describe("buildUptimeSummary", () => {
  it("has no uptime figure until something has been recorded", () => {
    const summary = buildUptimeSummary([], coverage(3, 0), ALL_KNOWN);
    expect(summary.uptimeFraction).toBeNull();
    expect(summary.days.every((day) => day.quality === "none")).toBe(true);
  });

  it("divides outage time by recorded time, not by the calendar", () => {
    // One recorded hour out of three days, with six minutes of it down.
    const days = coverage(3, 0);
    days[1].sampledSeconds = 3_600;
    const start = dayStartMs(1) + HOUR;
    const summary = buildUptimeSummary([report(start, start + 6 * 60_000)], days, ALL_KNOWN);
    expect(summary.uptimeFraction).toBeCloseTo(0.9, 6);
  });

  it("does not count a silence as an outage", () => {
    const start = dayStartMs(0) + HOUR;
    const summary = buildUptimeSummary(
      [
        report(start, start + 2 * 60_000),
        report(start + 5 * HOUR, start + 9 * HOUR, "dishUnreachable", { watchedMs: 4 * HOUR }),
      ],
      coverage(1),
      ALL_KNOWN,
    );
    expect(summary.outageCount).toBe(1);
    expect(summary.outageMs).toBe(2 * 60_000);
    expect(summary.unreachableMs).toBe(4 * HOUR);
    expect(summary.days[0].quality).toBe("degraded");
  });

  it("does not count a drop while the dish was starting up, asleep on schedule or stowed", () => {
    const start = dayStartMs(0) + HOUR;
    const summary = buildUptimeSummary(
      [
        report(start, start + 52_000, "starlinkOutage", { cause: "BOOTING" }),
        report(start + HOUR, start + 7 * HOUR, "starlinkOutage", { cause: "SLEEPING" }),
        report(start + 8 * HOUR, start + 9 * HOUR, "starlinkOutage", { cause: "STOWED" }),
      ],
      coverage(1),
      ALL_KNOWN,
    );
    expect(summary.outageCount).toBe(0);
    expect(summary.uptimeFraction).toBe(1);
    expect(summary.days[0].quality).toBe("perfect");
  });

  it("totals none of a silence whose watched time is unknown", () => {
    // Written before it was tracked, or by a recorder restarted mid-silence.
    const start = dayStartMs(0) + HOUR;
    const summary = buildUptimeSummary(
      [report(start, start + 8 * HOUR, "dishUnreachable")],
      coverage(1),
      ALL_KNOWN,
    );
    expect(summary.unreachableMs).toBe(0);
    expect(summary.outageMs).toBe(0);
  });

  it("totals only the watched part of a silence, placed just before the dish answered", () => {
    // Quiet from 23:48 to 07:52 the next day; awake and failing for its last 52 min.
    const start = dayStartMs(0) + 23 * HOUR + 48 * 60_000;
    const end = dayStartMs(1) + 7 * HOUR + 52 * 60_000;
    const watched = 52 * 60_000;
    const summary = buildUptimeSummary(
      [report(start, end, "dishUnreachable", { watchedMs: watched })],
      coverage(2),
      ALL_KNOWN,
    );
    expect(summary.unreachableMs).toBe(watched);
    expect(summary.days.map((day) => day.unreachableMs)).toEqual([0, watched]);
    expect(summary.outageMs).toBe(0);
  });

  it("marks a day the dish only went unanswered as unreachable, not unrecorded", () => {
    const start = dayStartMs(0) + HOUR;
    const summary = buildUptimeSummary(
      [report(start, start + 3 * HOUR, "dishUnreachable", { watchedMs: 3 * HOUR })],
      coverage(2, 0),
      ALL_KNOWN,
    );
    expect(summary.days.map((day) => day.quality)).toEqual(["unreachable", "none"]);
  });

  it("leaves days before the report history unknown and out of the figures", () => {
    const summary = buildUptimeSummary([], coverage(4), dayStartMs(2));
    expect(summary.days.map((day) => day.quality)).toEqual([
      "noHistory",
      "noHistory",
      "perfect",
      "perfect",
    ]);
    expect(summary.statsFromMs).toBe(dayStartMs(2));
  });

  it("works the figures out over the last 30 days only", () => {
    const old = dayStartMs(5) + HOUR;
    const recent = dayStartMs(39) + HOUR;
    const summary = buildUptimeSummary(
      [report(old, old + 30_000), report(recent, recent + 3 * 60_000)],
      coverage(40),
      ALL_KNOWN,
    );
    expect(summary.statsFromMs).toBe(dayStartMs(10));
    expect(summary.outageCount).toBe(1);
    expect(summary.mttrMs).toBe(3 * 60_000);
    expect(summary.days[5].quality).toBe("good");
  });

  it("grades a recorded day by its outage minutes", () => {
    const at = (index: number) => dayStartMs(index) + HOUR;
    const summary = buildUptimeSummary(
      [
        report(at(1), at(1) + 30_000),
        report(at(2), at(2) + 5 * 60_000),
        report(at(3), at(3) + 11 * 60_000),
      ],
      coverage(4),
      ALL_KNOWN,
    );
    expect(summary.days.map((day) => day.quality)).toEqual(["perfect", "good", "degraded", "poor"]);
  });

  it("splits an outage across the two days it spans", () => {
    const midnight = dayStartMs(1);
    const summary = buildUptimeSummary(
      [report(midnight - 3 * 60_000, midnight + 7 * 60_000)],
      coverage(2),
      ALL_KNOWN,
    );
    expect(summary.days[0].outageMs).toBe(3 * 60_000);
    expect(summary.days[1].outageMs).toBe(7 * 60_000);
    expect(summary.outageCount).toBe(1);
  });

  it("follows the recorder's day boundaries through a 23-hour day", () => {
    // A clock change: the first day is an hour short, so the second starts at
    // 23h. A fixed 24-hour step would put this outage on the wrong day.
    const days: CoverageDay[] = [
      { t: FIRST_DAY_SEC, sampledSeconds: 23 * 3_600, expectedSeconds: 23 * 3_600 },
      { t: FIRST_DAY_SEC + 23 * 3_600, sampledSeconds: DAY_SEC, expectedSeconds: DAY_SEC },
    ];
    const start = (FIRST_DAY_SEC + 23 * 3_600) * 1000 + 30 * 60_000;
    const summary = buildUptimeSummary([report(start, start + 2 * 60_000)], days, ALL_KNOWN);
    expect(summary.days[0].outageMs).toBe(0);
    expect(summary.days[1].outageMs).toBe(2 * 60_000);
  });

  it("works out MTBF from up time and MTTR from outage length", () => {
    const a = dayStartMs(0) + HOUR;
    const b = dayStartMs(1) + HOUR;
    const summary = buildUptimeSummary(
      [report(a, a + 60_000), report(b, b + 3 * 60_000)],
      coverage(2),
      ALL_KNOWN,
    );
    expect(summary.mttrMs).toBe(2 * 60_000);
    expect(summary.mtbfMs).toBe((2 * DAY - 4 * 60_000) / 2);
  });
});

describe("reportsOnDay", () => {
  it("lists both kinds touching the day, earliest first", () => {
    const start = dayStartMs(0);
    const later = report(start + 5 * HOUR, start + 6 * HOUR, "dishUnreachable");
    const earlier = report(start + HOUR, start + HOUR + 60_000);
    const nextDay = report(start + DAY + HOUR, start + DAY + 2 * HOUR);
    const listed = reportsOnDay([later, nextDay, earlier], { startMs: start, endMs: start + DAY });
    expect(listed.map((row) => row.id)).toEqual([earlier.id, later.id]);
  });
});
