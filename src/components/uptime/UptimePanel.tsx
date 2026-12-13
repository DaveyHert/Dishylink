import { useMemo, useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import {
  dayNoonMs,
  isOutage,
  reportsOnDay,
  STATS_DAYS,
  type DayQuality,
  type UptimeDay,
} from "@core/uptimeSummary";
import { useUptimeSummary } from "../../hooks/useUptimeSummary";
import { useTimeLocale } from "../../hooks/useTimeLocale";
import {
  formatClockTimeShort,
  formatDate,
  formatEventDuration,
  widestClockTime,
} from "../../lib/format";
import { SectionCard } from "../ui/section-card";
import { Callout } from "../ui/callout";
import { Explainer } from "../ui/explainer";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { StatLabel } from "../shared/InfoDot";
import { UptimeHeatmap } from "./UptimeHeatmap";
import { QUALITY_COLOR } from "./uptimeColors";
import type { TranslationKey } from "@core/i18n/resources";
import type { OutageReport } from "@core/postmortem";
import { outageEventLabel } from "@core/telemetry";

const LEGEND: DayQuality[] = ["none", "perfect", "good", "degraded", "poor"];

function Stat({
  label,
  tip,
  value,
  sub,
}: {
  label: string;
  tip: string;
  value: string;
  sub: string;
}) {
  return (
    <div className='flex flex-col gap-1 rounded-xl bg-card px-5 py-4'>
      <StatLabel tip={tip}>{label}</StatLabel>
      <span className='text-[28px] leading-none font-semibold tracking-tight'>{value}</span>
      <span className='text-[11px] text-muted-foreground'>{sub}</span>
    </div>
  );
}

export function UptimePanel() {
  const { t, i18n } = useTranslation();
  const locale = useTimeLocale();
  const { summary, reports, unavailable } = useUptimeSummary();
  const [selected, setSelected] = useState<UptimeDay | null>(null);
  const timeWidthCh = useMemo(() => widestClockTime(locale), [locale]);

  if (unavailable) {
    return (
      <Callout>
        <Trans i18nKey='uptime.needsRecorder' components={{ code: <code /> }} />
      </Callout>
    );
  }

  const pending = "…";
  const duration = (ms: number | null | undefined) =>
    ms === null || ms === undefined ? t("uptime.na") : formatEventDuration(ms, t);
  const uptime =
    summary === null
      ? pending
      : summary.uptimeFraction === null
        ? t("uptime.na")
        : new Intl.NumberFormat(i18n.language, {
            style: "percent",
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }).format(summary.uptimeFraction);
  const selectedDay = selected && summary?.days.find((day) => day.startMs === selected.startMs);
  const dayReports = selectedDay ? reportsOnDay(reports, selectedDay) : [];
  const dayOutages = dayReports.filter(isOutage);
  const dayNotCounted = dayReports.filter((report) => !isOutage(report));
  const reportRow = (report: OutageReport, day: UptimeDay) => (
    <li key={report.id} className='flex items-baseline gap-3'>
      <span
        className='font-mono text-[11px] whitespace-nowrap text-muted-foreground tabular-nums'
        style={{ minWidth: `${timeWidthCh}ch` }}
      >
        {formatClockTimeShort(report.startMs, locale)}
      </span>
      <span className='min-w-0 flex-1 truncate'>
        {report.source === "dishUnreachable"
          ? t("uptime.kindUnreachable")
          : isOutage(report) || report.cause === null
            ? t("uptime.kindOutage")
            : outageEventLabel(report.cause, t)}
        {report.startMs < day.startMs && (
          <span className='text-muted-foreground'>
            {" "}
            {t("uptime.fromDate", { date: formatDate(report.startMs, locale) })}
          </span>
        )}
      </span>
      <span className='tabular-nums'>{formatEventDuration(report.endMs - report.startMs, t)}</span>
    </li>
  );
  // The figures cover 30 days unless the report history is younger than that.
  const statsWindowStartMs = summary?.days[summary.days.length - STATS_DAYS]?.startMs ?? 0;
  const statsPeriod =
    summary?.statsFromMs != null && summary.statsFromMs > statsWindowStartMs
      ? t("uptime.statsSince", { date: formatDate(summary.statsFromMs, locale) })
      : t("uptime.statUptimeSub");
  const statsSub = summary?.unreachableMs
    ? t("uptime.statUptimeSubUnreachable", {
        period: statsPeriod,
        duration: duration(summary.unreachableMs),
      })
    : statsPeriod;

  return (
    <div className='flex flex-col gap-3.5'>
      <section className='grid grid-cols-2 gap-3.5 sm:grid-cols-4'>
        <Stat
          label={t("uptime.statUptime")}
          tip={t("uptime.statUptimeTip")}
          value={uptime}
          sub={statsSub}
        />
        <Stat
          label={t("uptime.statOutages")}
          tip={t("uptime.statOutagesTip")}
          value={summary ? String(summary.outageCount) : pending}
          sub={t("uptime.statOutagesSub", {
            duration: summary?.outageMs ? duration(summary.outageMs) : t("uptime.none"),
          })}
        />
        <Stat
          label={t("uptime.statMTBF")}
          tip={t("uptime.statMTBFTip")}
          value={summary ? duration(summary.mtbfMs) : pending}
          sub={t("uptime.statMTBFSub")}
        />
        <Stat
          label={t("uptime.statMTTR")}
          tip={t("uptime.statMTTRTip")}
          value={summary ? duration(summary.mttrMs) : pending}
          sub={t("uptime.statMTTRSub")}
        />
      </section>

      <SectionCard title={t("uptime.gridTitle")} meta={t("uptime.gridMeta")}>
        {summary && (
          <UptimeHeatmap
            days={summary.days}
            selectedStartMs={selectedDay?.startMs ?? null}
            onSelect={(day) => setSelected(day.startMs === selectedDay?.startMs ? null : day)}
          />
        )}
        <div className='mt-3 flex items-center gap-1.5 text-[11.5px] text-muted-foreground'>
          <span className='mr-0.5'>{t("uptime.legendLess")}</span>
          {LEGEND.map((quality) => {
            const meaning =
              quality === "none"
                ? t("uptime.legendNoData")
                : t(`uptime.quality.${quality}` as TranslationKey);
            return (
              <Tooltip key={quality}>
                <TooltipTrigger asChild>
                  <span
                    tabIndex={0}
                    aria-label={meaning}
                    className='inline-block size-[11px] rounded-[2px]'
                    style={{ background: QUALITY_COLOR[quality] }}
                  />
                </TooltipTrigger>
                <TooltipContent side='top'>{meaning}</TooltipContent>
              </Tooltip>
            );
          })}
          <span className='ml-0.5'>{t("uptime.legendMore")}</span>
        </div>

        {selectedDay && (
          <div className='mt-4 border-t border-border pt-3'>
            <div className='flex items-baseline justify-between gap-3'>
              <span className='text-[13.5px] font-semibold'>
                {formatDate(dayNoonMs(selectedDay), locale)}
              </span>
              {selectedDay.recordedMs > 0 && (
                <span className='text-[11.5px] text-muted-foreground'>
                  {t("uptime.dayRecorded", { recorded: duration(selectedDay.recordedMs) })}
                </span>
              )}
            </div>
            {selectedDay.quality === "noHistory" ||
            (selectedDay.quality === "none" && dayReports.length === 0) ? (
              <p className='mt-2 text-[12.5px] text-muted-foreground'>
                {selectedDay.quality === "noHistory"
                  ? t("uptime.dayNoHistory")
                  : t("uptime.dayNotRecorded")}
              </p>
            ) : (
              <>
                {dayOutages.length === 0 ? (
                  <p className='mt-2 text-[12.5px] text-muted-foreground'>{t("uptime.dayEmpty")}</p>
                ) : (
                  <ul className='mt-2 flex flex-col gap-1 text-[12.5px]'>
                    {dayOutages.map((report) => reportRow(report, selectedDay))}
                  </ul>
                )}
                {dayNotCounted.length > 0 && (
                  <>
                    <p className='mt-3 text-[11.5px] text-muted-foreground'>
                      {t("uptime.dayNotCounted")}
                    </p>
                    <ul className='mt-1 flex flex-col gap-1 text-[12.5px]'>
                      {dayNotCounted.map((report) => reportRow(report, selectedDay))}
                    </ul>
                  </>
                )}
              </>
            )}
          </div>
        )}
      </SectionCard>

      {/* The column's gap already spaces it from the card above. */}
      <Explainer title={t("uptime.howMeasured")} className='mt-0'>
        {t("uptime.howMeasuredBody")}
      </Explainer>
    </div>
  );
}
