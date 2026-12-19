import type { DayQuality } from "@core/uptimeSummary";

const NO_DATA = "color-mix(in srgb, var(--ink-muted) 22%, transparent)";

export const QUALITY_COLOR: Record<DayQuality, string> = {
  none: NO_DATA,
  noHistory: NO_DATA,
  unreachable: NO_DATA,
  perfect: "var(--status-good)",
  good: "color-mix(in srgb, var(--status-good) 55%, transparent)",
  degraded: "var(--chart-warm)",
  poor: "var(--status-critical)",
};
