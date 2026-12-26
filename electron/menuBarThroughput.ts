// Formatting for the two throughput readouts — the macOS menu-bar tray title and
// the Windows floating widget — kept apart from main.ts so it can be tested without
// pulling in Electron. Pure functions, no app state. (The Windows widget's window —
// its placement, dragging, and remembered position — lives in throughputWidget.ts.)

// Where each unit takes over: just under the round number, at the first rate the smaller
// unit would round up to a needless extra digit ("1000Kb/s", "1000.0Mb/s").
const MEGABIT_FROM_BPS = 999.5e3;
const GIGABIT_FROM_BPS = 999.95e6;

/**
 * Compact bitrate for the narrow menu bar: "1.2Mb/s", "340Kb/s", "2.0Gb/s".
 *
 * The thresholds are the SI boundaries the dashboard's formatter uses too
 * (src/lib/format.ts: K below 1e6, M below 1e9, G above), less the sliver below each
 * that would round up to a thousand of the smaller unit; the unit is spelled out
 * as "b/s" so the menu bar reads as a rate on its own, where the dashboard's tile
 * has a "Download"/"Upload" label beside it (there it renders "1.2 Mbps"). Input
 * is bits per second — the same unit the dish reports and the dashboard renders.
 */
export function formatMenuBarRate(bitsPerSecond: number): string {
  if (bitsPerSecond >= GIGABIT_FROM_BPS) return `${(bitsPerSecond / 1e9).toFixed(1)}Gb/s`;
  if (bitsPerSecond >= MEGABIT_FROM_BPS) return `${(bitsPerSecond / 1e6).toFixed(1)}Mb/s`;
  return `${Math.round(bitsPerSecond / 1e3)}Kb/s`;
}

// As wide as a digit in the title's monospaced font, which a figure space is not.
const NO_BREAK_SPACE = "\u00a0";
const LONGEST_RATE = "999.9Mb/s";

/**
 * The macOS menu-bar title, "↓39Kb/s ↑159Kb/s", with each rate right-aligned in a slot
 * wide enough for the longest one, so neither moves when the other changes length.
 *
 * The width has to hold at every rate, with the tray icon shown or hidden. A title that
 * changes width shifts every item to its left, and makes macOS lay the menu bar out
 * again each time; one that keeps its width is only redrawn. This counts characters, so
 * it holds only in a monospaced font.
 */
export function formatMenuBarTitle(downBps: number, upBps: number): string {
  const slot = (bps: number): string =>
    formatMenuBarRate(bps).padStart(LONGEST_RATE.length, NO_BREAK_SPACE);
  return `↓${slot(downBps)} ↑${slot(upBps)}`;
}

/**
 * The same rate with a space before the unit — "1.2 Mb/s" — for a readout with
 * width to spare. formatMenuBarRate is the packed spelling for a width-constrained
 * surface; this loosens it, so both share one set of thresholds and one unit.
 */
export function formatSpacedRate(bitsPerSecond: number): string {
  return formatMenuBarRate(bitsPerSecond).replace(/(?=[KMG]b\/s$)/, " ");
}
