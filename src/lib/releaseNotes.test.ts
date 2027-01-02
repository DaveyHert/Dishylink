import { describe, expect, it } from "vitest";
import { isNewerRelease, parseChangelog, releaseNotesSince } from "./releaseNotes";

const SAMPLE = `# Changelog

All notable changes are documented here.

## [1.4.0] - 2026-12-23

### WiFi networks

- Router settings can now manage your WiFi networks, with the same options
  as the official app. (#110)
- Deleting a rule always asks first.

### Fixed

- \`HOST_LAN_IP\` can carry a prefix length.

## [1.3.1] - 2026-11-02

A plain paragraph
on two lines.

- One fix.
`;

describe("parseChangelog", () => {
  const releases = parseChangelog(SAMPLE);

  it("splits the file into releases, newest first, skipping the preamble", () => {
    expect(releases.map((release) => [release.version, release.date])).toEqual([
      ["1.4.0", "2026-12-23"],
      ["1.3.1", "2026-11-02"],
    ]);
  });

  it("joins a bullet's wrapped lines into one", () => {
    expect(releases[0].sections[0]).toEqual({
      title: "WiFi networks",
      items: [
        {
          text: "Router settings can now manage your WiFi networks, with the same options as the official app. (#110)",
          bullet: true,
        },
        { text: "Deleting a rule always asks first.", bullet: true },
      ],
    });
    expect(releases[0].sections[1].items[0].text).toBe("`HOST_LAN_IP` can carry a prefix length.");
  });

  it("keeps text outside a section, and plain paragraphs", () => {
    expect(releases[1].sections).toEqual([
      {
        title: null,
        items: [
          { text: "A plain paragraph on two lines.", bullet: false },
          { text: "One fix.", bullet: true },
        ],
      },
    ]);
  });
});

describe("isNewerRelease", () => {
  it("compares versions part by part, a missing part counting as 0", () => {
    expect(isNewerRelease("1.4.0", "1.3.1")).toBe(true);
    expect(isNewerRelease("1.10.0", "1.9.0")).toBe(true);
    expect(isNewerRelease("1.3.0", "1.3")).toBe(false);
    expect(isNewerRelease("1.3.1", "1.3")).toBe(true);
    expect(isNewerRelease("1.2.0", "1.3")).toBe(false);
  });
});

describe("releaseNotesSince", () => {
  it("gives only the releases after the last one seen", () => {
    expect(releaseNotesSince("1.3.1", "en").map((release) => release.version)).toEqual(["1.4.0"]);
    expect(releaseNotesSince("1.3", "en").map((release) => release.version)).toEqual([
      "1.4.0",
      "1.3.1",
    ]);
  });

  it("leaves out pull request numbers", () => {
    const texts = releaseNotesSince(null, "en").flatMap((release) =>
      release.sections.flatMap((section) => section.items.map((item) => item.text)),
    );
    expect(texts.some((text) => /\(#\d/.test(text))).toBe(false);
    expect(texts).toContain("Deleting a rule always asks first.");
  });

  it("tells every language the same releases, with the same number of entries", () => {
    const shape = (locale: Parameters<typeof releaseNotesSince>[1]) =>
      releaseNotesSince(null, locale).map((release) => [
        release.version,
        release.sections.map((section) => section.items.length),
      ]);
    for (const locale of ["es", "fr", "de", "pt", "ja"] as const) {
      expect(shape(locale)).toEqual(shape("en"));
    }
  });
});
