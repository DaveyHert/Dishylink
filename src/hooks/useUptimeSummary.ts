import { useEffect, useMemo, useState } from "react";
import { buildUptimeSummary, type CoverageDay, type UptimeSummary } from "@core/uptimeSummary";
import { REPORT_RETENTION_DAYS, type OutageReport } from "@core/postmortem";
import { apiRequest } from "../lib/apiHost";
import { useOutageReports } from "./useOutageReports";
import { usePersistedHistory } from "./usePersistedHistory";

export interface UptimeState {
  summary: UptimeSummary | null;
  reports: OutageReport[];
  /** True when the history recorder isn't reachable. */
  unavailable: boolean;
}

const COVERAGE_RANGE = "365d";

interface YearOfReports {
  reports: OutageReport[];
  historySinceMs: number;
}

/**
 * The year of reports is read once when the panel opens: past days do not
 * change, and a year of them on every poll would be megabytes. New outages
 * arrive through the dashboard's 30-day feed, merged on top.
 */
export function useUptimeSummary(): UptimeState {
  const coverage = usePersistedHistory<{ range: string; buckets: CoverageDay[] }>(
    `/api/energy?range=${COVERAGE_RANGE}`,
    true,
  );
  const recent = useOutageReports();
  const [year, setYear] = useState<YearOfReports | null>(null);
  const [yearFailed, setYearFailed] = useState(false);

  useEffect(() => {
    let disposed = false;
    apiRequest(`/api/outages/reports?days=${REPORT_RETENTION_DAYS}`)
      .then(async (response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const body = (await response.json()) as Partial<YearOfReports>;
        if (!disposed) {
          setYear({
            reports: body.reports ?? [],
            // A recorder older than the history marker vouches for nothing.
            historySinceMs: body.historySinceMs ?? Date.now(),
          });
        }
      })
      .catch(() => {
        if (!disposed) setYearFailed(true);
      });
    return () => {
      disposed = true;
    };
  }, []);

  const reports = useMemo(() => {
    const byId = new Map((year?.reports ?? []).map((report) => [report.id, report]));
    for (const report of recent) byId.set(report.id, report);
    return [...byId.values()];
  }, [year, recent]);

  // A recorder older than the uptime calendar answers an unknown range with
  // today's hourly bars, which would draw as days.
  const buckets = coverage.data?.range === COVERAGE_RANGE ? coverage.data.buckets : undefined;
  const summary = useMemo(
    () => (buckets && year ? buildUptimeSummary(reports, buckets, year.historySinceMs) : null),
    [reports, buckets, year],
  );
  return { summary, reports, unavailable: coverage.unavailable || yearFailed };
}
