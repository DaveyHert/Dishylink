import { describe, expect, it } from "vitest";
import {
  createMenuBarTitle,
  formatMenuBarRate,
  formatSpacedRate,
  TITLE_SHRINK_AFTER_MS,
} from "./menuBarThroughput";

describe("formatMenuBarRate", () => {
  it("shows Kb/s below 1 Mbps, rounded to whole K", () => {
    expect(formatMenuBarRate(0)).toBe("0Kb/s");
    expect(formatMenuBarRate(340_000)).toBe("340Kb/s");
    // A quiet link rounds down to 0Kb/s rather than showing a bare number.
    expect(formatMenuBarRate(400)).toBe("0Kb/s");
    expect(formatMenuBarRate(49_400)).toBe("49Kb/s");
  });

  it("switches to Mb/s once Kb/s would round to 1000", () => {
    expect(formatMenuBarRate(999_499)).toBe("999Kb/s");
    expect(formatMenuBarRate(999_500)).toBe("1.0Mb/s");
    expect(formatMenuBarRate(1_000_000)).toBe("1.0Mb/s");
    expect(formatMenuBarRate(1_200_000)).toBe("1.2Mb/s");
  });

  it("drops the tenths from 10 up", () => {
    expect(formatMenuBarRate(9_940_000)).toBe("9.9Mb/s");
    expect(formatMenuBarRate(9_960_000)).toBe("10Mb/s");
    expect(formatMenuBarRate(23_400_000)).toBe("23Mb/s");
    expect(formatMenuBarRate(250_300_000)).toBe("250Mb/s");
    expect(formatMenuBarRate(10e9)).toBe("10Gb/s");
  });

  it("switches to Gb/s once Mb/s would round to 1000", () => {
    expect(formatMenuBarRate(999_499_999)).toBe("999Mb/s");
    expect(formatMenuBarRate(999_500_000)).toBe("1.0Gb/s");
    expect(formatMenuBarRate(1_000_000_000)).toBe("1.0Gb/s");
    expect(formatMenuBarRate(2_400_000_000)).toBe("2.4Gb/s");
  });
});

describe("createMenuBarTitle", () => {
  // A no-break space is hard to see in a string, so these spell it "_".
  const shown = (title: string) => title.replaceAll("\u00a0", "_");

  it("pads the whole readout on the left beside the icon", () => {
    const title = createMenuBarTitle();
    expect(shown(title(39_000, 159_000, true, 0))).toBe("_↓39Kb/s ↑159Kb/s");
    expect(shown(title(0, 0, true, 0))).toBe("____↓0Kb/s ↑0Kb/s");
    expect(shown(title(250.3e6, 20.1e6, true, 0))).toBe("_↓250Mb/s ↑20Mb/s");
  });

  it("keeps one width beside the icon at every pair of rates", () => {
    const title = createMenuBarTitle();
    const rates = [
      0, 9_000, 59_000, 340_000, 999_499, 999_500, 1.2e6, 9.94e6, 9.95e6, 9.96e6, 23.5e6, 300e6,
      999.4e6, 999.5e6, 999.95e6, 2.4e9, 9.95e9, 10e9, 100e9,
    ];
    const widths = rates.flatMap((down) => rates.map((up) => title(down, up, true, 0).length));
    expect(new Set(widths)).toEqual(new Set([17]));
  });

  it("starts with no padding when the icon is hidden", () => {
    expect(shown(createMenuBarTitle()(0, 0, false, 0))).toBe("↓0Kb/s ↑0Kb/s");
  });

  it("widens at once and narrows late when the icon is hidden", () => {
    const title = createMenuBarTitle();
    title(9_000, 9_000, false, 0);
    expect(shown(title(9_000, 120_000, false, 1_000))).toBe("↓9Kb/s ↑120Kb/s");
    expect(shown(title(9_000, 9_000, false, 2_000))).toBe("__↓9Kb/s ↑9Kb/s");
    const shrinkMs = 1_000 + TITLE_SHRINK_AFTER_MS;
    expect(shown(title(9_000, 9_000, false, shrinkMs - 1))).toBe("__↓9Kb/s ↑9Kb/s");
    expect(shown(title(9_000, 9_000, false, shrinkMs))).toBe("↓9Kb/s ↑9Kb/s");
  });

  it("narrows only to what the last minute needed", () => {
    const title = createMenuBarTitle();
    title(120_000, 120_000, false, 0);
    title(9_000, 59_000, false, 30_000);
    expect(shown(title(9_000, 9_000, false, TITLE_SHRINK_AFTER_MS))).toBe("_↓9Kb/s ↑9Kb/s");
  });
});

describe("formatSpacedRate", () => {
  it("adds a single space before the unit at every scale", () => {
    expect(formatSpacedRate(0)).toBe("0 Kb/s");
    expect(formatSpacedRate(340_000)).toBe("340 Kb/s");
    expect(formatSpacedRate(1_200_000)).toBe("1.2 Mb/s");
    expect(formatSpacedRate(2_400_000_000)).toBe("2.4 Gb/s");
    expect(formatSpacedRate(999_499)).toBe("999 Kb/s");
    expect(formatSpacedRate(999_500)).toBe("1.0 Mb/s");
  });

  it("keeps the tenths at every size", () => {
    expect(formatSpacedRate(23_500_000)).toBe("23.5 Mb/s");
    expect(formatSpacedRate(999_949_999)).toBe("999.9 Mb/s");
    expect(formatSpacedRate(999_950_000)).toBe("1.0 Gb/s");
  });
});
