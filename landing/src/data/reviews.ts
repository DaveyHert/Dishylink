import snapshot from "./reviews.json";
import { STORES } from "../constants";
import {
  DEFAULT_LOCALE,
  LOCALE_BY_ENGLISH_NAME,
  type Locale,
  type WrittenLanguage,
} from "../i18n/locales";

// Each language's translation of every review, by id. Written by hand alongside a
// refresh; a review with no entry yet is shown in English.
const translationFiles = import.meta.glob<Record<string, string>>("./reviews-i18n/*.json", {
  eager: true,
  import: "default",
});
const translations = (locale: Locale) => translationFiles[`./reviews-i18n/${locale}.json`] ?? {};

// Written by scripts/fetch-reviews.mjs — refresh with `npm run reviews` and
// commit the JSON rather than editing it by hand.

export type ReviewSource =
  | "chrome"
  | "firefox"
  | "edge"
  | "supporter"
  | "producthunt"
  | "youtube"
  | "reddit"
  | "bandaancha"
  | "site";

export interface Review {
  id: string;
  source: ReviewSource;
  name: string;
  /** Null for Buy Me a Coffee notes, which carry no rating. */
  stars: number | null;
  text: string;
  date: string;
  url: string;
  /** Site path to the reviewer's photo, or to a drawn face when they have none. */
  avatar: string;
  /** Set when `text` is our English translation; the page says so beside the quote. */
  translatedFrom?: string;
  /** The reviewer's own words, when `text` is a translation of them. */
  original?: string;
  /** ISO country code. Edge publishes it; the others are set by hand where the reviewer
   *  or the place they wrote says so, and left out where nothing does. */
  country?: string | null;
}

export const reviews = snapshot.reviews as Review[];

/**
 * A review as a reader of `locale` sees it: the reviewer's own words when they
 * wrote in that language, otherwise a translation, with the language it was
 * written in so the page can say it was translated.
 */
export function reviewIn(
  review: Review,
  locale: Locale,
): { text: string; from?: WrittenLanguage; original?: string } {
  const written = review.translatedFrom
    ? (LOCALE_BY_ENGLISH_NAME[review.translatedFrom] ?? DEFAULT_LOCALE)
    : DEFAULT_LOCALE;
  const translated = locale === DEFAULT_LOCALE ? review.text : translations(locale)[review.id];
  if (written === locale) return { text: review.original ?? translated ?? review.text };
  const original = review.original ?? review.text;
  if (translated) return { text: translated, from: written, original };
  // No translation into this language yet: the English text, translated or not.
  return written === DEFAULT_LOCALE
    ? { text: review.text }
    : { text: review.text, from: written, original };
}

/** Faces for reviews that came with no words: shown in the grid, not clickable. */
export const silentFaces: string[] = snapshot.silent;

/** Supporters have no logo file: they use the sponsor menu's CoffeeIcon, which follows the theme. */
export const SOURCES: Record<ReviewSource, { label: string; logo?: string }> = {
  chrome: { label: "Chrome Web Store", logo: "/browsers/chrome.svg" },
  firefox: { label: "Firefox Add-ons", logo: "/browsers/firefox.svg" },
  edge: { label: "Edge Add-ons", logo: "/browsers/edge.svg" },
  supporter: { label: "Supporter" },
  producthunt: { label: "Product Hunt", logo: "/producthunt.svg" },
  youtube: { label: "YouTube", logo: "/youtube.svg" },
  reddit: { label: "Reddit", logo: "/reddit.svg" },
  bandaancha: { label: "BandaAncha", logo: "/bandaancha.svg" },
  site: { label: "dishylink.com", logo: "/favicon.svg" },
};

/** Where a visitor goes to leave one. Edge has no reviews route, so it lands on the listing. */
const storePage = (id: string, path = "") => (STORES[id] ? `${STORES[id]}${path}` : null);

export const reviewLinks = [
  { label: "Chrome", href: storePage("chrome", "/reviews") },
  { label: "Firefox", href: storePage("firefox", "reviews/") },
  { label: "Edge", href: storePage("edge") },
].filter((link): link is { label: string; href: string } => link.href !== null);

const storeRatings = Object.values(snapshot.ratings).filter((r) => r.count > 0);
const storeCount = storeRatings.reduce((sum, r) => sum + r.count, 0);
const starTotal = storeRatings.reduce((sum, r) => sum + r.average * r.count, 0);

// Without the reviews left on dishylink.com, which the page adds as it loads them.
export const rating = {
  // One per face in the grid: every quote, plus every rating, coffee and comment shown without words.
  count: reviews.length + silentFaces.length,
  average: starTotal / storeCount,
  starTotal,
  starredCount: storeCount,
};
