// Formatting for the two throughput readouts — the macOS menu-bar tray title and
// the Windows floating widget — kept apart from main.ts so it can be tested without
// pulling in Electron. Pure functions, no app state. (The Windows widget's window —
// its placement, dragging, and remembered position — lives in throughputWidget.ts.)

// Where each unit takes over: just under the round number, at the first rate the smaller
// unit would round up to a needless extra digit ("1000Kb/s", "1000Mb/s", "1000.0 Mb/s").
const MEGABIT_FROM_BPS = 999.5e3;
const GIGABIT_FROM_BPS = 999.5e6;
const SPACED_GIGABIT_FROM_BPS = 999.95e6;

/**
 * Compact bitrate for the narrow menu bar: "340Kb/s", "1.2Mb/s", "24Mb/s", "2.0Gb/s".
 *
 * The thresholds are the SI boundaries the dashboard's formatter uses too
 * (src/lib/format.ts: K below 1e6, M below 1e9, G above), less the sliver below each
 * that would round up to a thousand of the smaller unit; the unit is spelled out
 * as "b/s" so the menu bar reads as a rate on its own, where the dashboard's tile
 * has a "Download"/"Upload" label beside it (there it renders "1.2 Mbps"). Input
 * is bits per second — the same unit the dish reports and the dashboard renders.
 *
 * Tenths are shown only below 10, so no rate is longer than "999Mb/s".
 */
export function formatMenuBarRate(bitsPerSecond: number): string {
  if (bitsPerSecond >= GIGABIT_FROM_BPS) return `${shortNumber(bitsPerSecond / 1e9)}Gb/s`;
  if (bitsPerSecond >= MEGABIT_FROM_BPS) return `${shortNumber(bitsPerSecond / 1e6)}Mb/s`;
  return `${Math.round(bitsPerSecond / 1e3)}Kb/s`;
}

/** "9.9", then "10": tenths dropped from the first value that would round to 10.0. */
function shortNumber(value: number): string {
  const tenths = value.toFixed(1);
  return Number(tenths) < 10 ? tenths : value.toFixed(0);
}

// As wide as a digit in the title's monospaced font, which a figure space is not.
const NO_BREAK_SPACE = "\u00a0";
const LONGEST_TITLE = "↓999Mb/s ↑999Mb/s";
/** How long a title shown without the icon keeps room it no longer needs. */
export const TITLE_SHRINK_AFTER_MS = 60_000;

/**
 * Builds the macOS menu-bar title, "↓39Kb/s ↑159Kb/s", padded on the left so it seldom
 * changes width. A change shifts every item to its left, and makes macOS lay the menu
 * bar out again; a title that keeps its width is only redrawn.
 *
 * Beside the icon it always has room for the longest title, so its width never changes.
 * With the icon hidden that room would be dead space, so it takes only what the last
 * minute needed: it widens at once and narrows late. That needs a memory of recent
 * titles, hence a builder rather than a plain function.
 *
 * Widths are counted in characters, so this holds only in a monospaced font.
 */
export function createMenuBarTitle(): (
  downBps: number,
  upBps: number,
  iconShown: boolean,
  nowMs: number,
) => string {
  const lastNeededMs = new Map<number, number>();
  return (downBps, upBps, iconShown, nowMs) => {
    const readout = `↓${formatMenuBarRate(downBps)} ↑${formatMenuBarRate(upBps)}`;
    lastNeededMs.set(readout.length, nowMs);
    for (const [length, neededMs] of lastNeededMs)
      if (nowMs - neededMs >= TITLE_SHRINK_AFTER_MS) lastNeededMs.delete(length);
    const width = iconShown ? LONGEST_TITLE.length : Math.max(...lastNeededMs.keys());
    return readout.padStart(width, NO_BREAK_SPACE);
  };
}

/**
 * The rate for a readout with width to spare: a space before the unit, and tenths at
 * every size of megabit and gigabit — "1.2 Mb/s", "23.5 Mb/s".
 */
export function formatSpacedRate(bitsPerSecond: number): string {
  if (bitsPerSecond >= SPACED_GIGABIT_FROM_BPS) return `${(bitsPerSecond / 1e9).toFixed(1)} Gb/s`;
  if (bitsPerSecond >= MEGABIT_FROM_BPS) return `${(bitsPerSecond / 1e6).toFixed(1)} Mb/s`;
  return `${Math.round(bitsPerSecond / 1e3)} Kb/s`;
}
