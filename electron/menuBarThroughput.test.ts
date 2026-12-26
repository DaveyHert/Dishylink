import { describe, expect, it } from "vitest";
import { formatMenuBarRate, formatMenuBarTitle, formatSpacedRate } from "./menuBarThroughput";

describe("formatMenuBarRate", () => {
  it("shows Kb/s below 1 Mbps, rounded to whole K", () => {
    expect(formatMenuBarRate(0)).toBe("0Kb/s");
    expect(formatMenuBarRate(340_000)).toBe("340Kb/s");
    // A quiet link rounds down to 0Kb/s rather than showing a bare number.
    expect(formatMenuBarRate(400)).toBe("0Kb/s");
    expect(formatMenuBarRate(49_400)).toBe("49Kb/s");
  });

  it("switches to Mb/s once Kb/s would round to 1000, one decimal", () => {
    expect(formatMenuBarRate(999_499)).toBe("999Kb/s");
    expect(formatMenuBarRate(999_500)).toBe("1.0Mb/s");
    expect(formatMenuBarRate(1_000_000)).toBe("1.0Mb/s");
    expect(formatMenuBarRate(1_200_000)).toBe("1.2Mb/s");
    expect(formatMenuBarRate(23_500_000)).toBe("23.5Mb/s");
  });

  it("switches to Gb/s once Mb/s would round to 1000.0, one decimal", () => {
    expect(formatMenuBarRate(999_949_999)).toBe("999.9Mb/s");
    expect(formatMenuBarRate(999_950_000)).toBe("1.0Gb/s");
    expect(formatMenuBarRate(999_999_999)).toBe("1.0Gb/s");
    expect(formatMenuBarRate(1_000_000_000)).toBe("1.0Gb/s");
    expect(formatMenuBarRate(2_400_000_000)).toBe("2.4Gb/s");
  });
});

describe("formatMenuBarTitle", () => {
  // A no-break space is hard to see in a string, so these spell it "_".
  const title = (down: number, up: number) =>
    formatMenuBarTitle(down, up).replaceAll("\u00a0", "_");

  it("right-aligns each rate in its own slot", () => {
    expect(title(39_000, 159_000)).toBe("↓___39Kb/s ↑__159Kb/s");
    expect(title(0, 0)).toBe("↓____0Kb/s ↑____0Kb/s");
    expect(title(999.9e6, 300e6)).toBe("↓999.9Mb/s ↑300.0Mb/s");
  });

  it("keeps the download still while the upload changes length", () => {
    const uploads = [0, 59_000, 340_000, 1.2e6, 300e6];
    const downloads = uploads.map((up) => title(23.5e6, up).split(" ")[0]);
    expect(new Set(downloads)).toEqual(new Set(["↓_23.5Mb/s"]));
  });

  it("keeps one width at every pair of rates", () => {
    const rates = [
      0, 9_000, 59_000, 340_000, 999_499, 999_500, 1.2e6, 23.5e6, 300e6, 999.9e6, 999.95e6, 2.4e9,
      10e9, 100e9,
    ];
    const widths = rates.flatMap((down) => rates.map((up) => title(down, up).length));
    expect(new Set(widths)).toEqual(new Set([21]));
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
});
