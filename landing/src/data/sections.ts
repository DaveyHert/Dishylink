import type { ImageMetadata } from "astro";
import type { Dictionary } from "../i18n";

// Eager and glob-literal so Vite can still trace every file at build time —
// `<Image>` needs real imports to emit derivatives and intrinsic dimensions,
// which a path assembled at runtime would not give it.
const screenshotFiles = import.meta.glob<{ default: ImageMetadata }>("../assets/shots/*.png", {
  eager: true,
});

function screenshotFile(name: string): ImageMetadata {
  const file = screenshotFiles[`../assets/shots/${name}.png`];
  if (!file) throw new Error(`No screenshot named ${name}.png in assets/shots`);
  return file.default;
}

export interface SectionMedia {
  light: ImageMetadata;
  /** Omitted for surfaces the app only draws dark, which then show that capture in both themes. */
  dark?: ImageMetadata;
  alt: string;
  widths?: number[];
  sizes?: string;
  /** A file in public/. Set means the still is a poster the visitor can play. */
  video?: string;
}

type Sizing = { widths?: number[]; sizes?: string };

/** Pairs `<name>-light.png` with `<name>-dark.png`, the convention every screenshot follows. */
function screenshot(name: string, sizing: Sizing = {}) {
  return (alt: string): SectionMedia => ({
    light: screenshotFile(`${name}-light`),
    dark: screenshotFile(`${name}-dark`),
    alt,
    ...sizing,
  });
}

/** A still that plays `src` on click. The video is never fetched until then. */
function video(poster: string, src: string, sizing: Sizing = {}) {
  return (alt: string): SectionMedia => ({
    light: screenshotFile(poster),
    alt,
    video: src,
    ...sizing,
  });
}

export interface SectionContent {
  label: string;
  id?: string;
  tint?: boolean;
  backdrop?: "halo" | "spotlight";
  /** Where the media sits relative to the prose; also decides centring. */
  layout: "media-right" | "media-left" | "two-media" | "full-media";
  title: string;
  body: string[];
  bullets?: [term: string, detail: string][];
  media: SectionMedia[];
}

/** Everything about a section but its words, which come from the page's language. */
interface SectionLayout {
  copy: keyof Dictionary["sections"];
  id?: string;
  tint?: boolean;
  backdrop?: "halo" | "spotlight";
  layout: SectionContent["layout"];
  /** One per screenshot, in order; each takes that screenshot's alt text. */
  media: ((alt: string) => SectionMedia)[];
}

const halfWidthSizing = { widths: [720, 1200, 1800], sizes: "(max-width: 1024px) 100vw, 660px" };

const LAYOUTS: SectionLayout[] = [
  {
    copy: "alignment",
    tint: true,
    layout: "media-right",
    media: [screenshot("alignment", halfWidthSizing)],
  },
  { copy: "speedtest", layout: "media-left", media: [screenshot("speedtest", halfWidthSizing)] },
  {
    copy: "network",
    backdrop: "halo",
    layout: "two-media",
    media: [screenshot("network-list"), screenshot("network-detail")],
  },
  {
    copy: "data",
    id: "data",
    layout: "two-media",
    media: [screenshot("data-usage"), screenshot("data-usage-billing")],
  },
  {
    copy: "power",
    id: "power",
    layout: "media-right",
    media: [screenshot("power", { sizes: "(max-width: 1024px) 100vw, 620px" })],
  },
  {
    copy: "latency",
    tint: true,
    layout: "media-left",
    media: [screenshot("latency", halfWidthSizing)],
  },
  {
    copy: "rules",
    id: "rules",
    layout: "media-right",
    media: [screenshot("network-rules", halfWidthSizing)],
  },
  {
    copy: "alerts",
    id: "alerts",
    layout: "full-media",
    media: [
      screenshot("alerts", {
        widths: [720, 1200, 1800, 2400],
        sizes: "(max-width: 1200px) 100vw, 1200px",
      }),
    ],
  },
  {
    copy: "controls",
    id: "controls",
    backdrop: "spotlight",
    layout: "two-media",
    media: [screenshot("settings-starlink"), screenshot("settings-router")],
  },
  {
    copy: "notifications",
    layout: "media-right",
    media: [screenshot("os-notifications", halfWidthSizing)],
  },
  {
    copy: "satellite",
    id: "satellite",
    layout: "full-media",
    media: [video("satellite", "/satellite-view.mp4")],
  },
];

export const sectionsFor = (t: Dictionary): SectionContent[] =>
  LAYOUTS.map(({ copy, media, ...layout }) => {
    const words = t.sections[copy];
    return {
      ...layout,
      label: words.label,
      title: words.title,
      body: words.body,
      bullets: words.bullets.length
        ? words.bullets.map(({ term, detail }) => [term, detail] as [string, string])
        : undefined,
      media: media.map((build, index) => build(words.alts[index] ?? "")),
    };
  });
