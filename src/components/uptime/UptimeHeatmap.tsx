// A year of days in week columns, oldest on the left, today in the last column.
// The SVG scales to the card's width, so the grid always fills it.

import { useTranslation } from "react-i18next";
import { dayNoonMs, type UptimeDay } from "@core/uptimeSummary";
import { formatDate, formatEventDuration } from "../../lib/format";
import { useTimeLocale } from "../../hooks/useTimeLocale";
import { weekdayNames } from "../network/rules/allowanceTerms";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { QUALITY_COLOR } from "./uptimeColors";

const CELL = 13;
const GAP = 3;
const STEP = CELL + GAP;
const LABEL_WIDTH = 30;
const MONTH_ROW = 16;

export function UptimeHeatmap({
  days,
  selectedStartMs,
  onSelect,
}: {
  days: UptimeDay[];
  selectedStartMs: number | null;
  onSelect: (day: UptimeDay) => void;
}) {
  const { t, i18n } = useTranslation();
  const locale = useTimeLocale();
  const weekdays = weekdayNames(i18n.language, "short");

  const leading = days.length > 0 ? new Date(dayNoonMs(days[0])).getDay() : 0;
  const slots: (UptimeDay | null)[] = [...Array<null>(leading).fill(null), ...days];
  const columns = Math.ceil(slots.length / 7);

  const months: { column: number; label: string }[] = [];
  let lastMonth = -1;
  slots.forEach((day, index) => {
    if (!day) return;
    const date = new Date(dayNoonMs(day));
    if (date.getMonth() === lastMonth) return;
    lastMonth = date.getMonth();
    // A month starting mid-column is labelled at the first column it fills.
    const column = Math.floor(index / 7) + (index % 7 === 0 ? 0 : 1);
    // Too close to the previous label to fit beside it: the earlier, partial
    // month gives way.
    if (months.length > 0 && column - months[months.length - 1].column < 3) months.pop();
    months.push({ column, label: date.toLocaleDateString(i18n.language, { month: "short" }) });
  });

  const width = LABEL_WIDTH + columns * STEP;
  const height = MONTH_ROW + 7 * STEP;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className='block h-auto w-full'
      role='group'
      aria-label={t("uptime.gridAria")}
    >
      {months.map(({ column, label }) => (
        <text
          key={`${label}-${column}`}
          x={LABEL_WIDTH + column * STEP}
          y={10}
          fontSize={9}
          fill='var(--ink-muted)'
        >
          {label}
        </text>
      ))}
      {[1, 3, 5].map((weekday) => (
        <text
          key={weekday}
          x={LABEL_WIDTH - 6}
          y={MONTH_ROW + weekday * STEP + CELL - 2}
          fontSize={9}
          fill='var(--ink-muted)'
          textAnchor='end'
        >
          {weekdays[weekday]}
        </text>
      ))}
      {slots.map((day, index) => {
        if (!day) return null;
        const selected = day.startMs === selectedStartMs;
        const label = `${formatDate(dayNoonMs(day), locale)}:${t(`uptime.quality.${day.quality}`)}`;
        const recorded =
          day.recordedMs === 0
            ? ""
            : ` · ${t("uptime.dayRecorded", { recorded: formatEventDuration(day.recordedMs, t) })}`;
        return (
          <Tooltip key={day.startMs}>
            <TooltipTrigger asChild>
              <rect
                x={LABEL_WIDTH + Math.floor(index / 7) * STEP}
                y={MONTH_ROW + (index % 7) * STEP}
                width={CELL}
                height={CELL}
                rx={2.5}
                fill={QUALITY_COLOR[day.quality]}
                stroke={selected ? "var(--ink)" : "none"}
                strokeWidth={1.5}
                className='cursor-pointer outline-none focus-visible:stroke-[var(--ink)]'
                role='button'
                tabIndex={0}
                aria-label={label + recorded}
                aria-pressed={selected}
                onClick={() => onSelect(day)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelect(day);
                  }
                }}
              />
            </TooltipTrigger>
            <TooltipContent>{label + recorded}</TooltipContent>
          </Tooltip>
        );
      })}
    </svg>
  );
}
