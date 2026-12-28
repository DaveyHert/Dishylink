// The site's languages match the app's (core/i18n/locale.ts). English is served
// unprefixed at /; every other language lives under its own /<code>/ prefix.

export const LOCALES = ["en", "es", "fr", "de", "pt"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

/** Every language with a prefixed copy of the site. */
export const PREFIXED_LOCALES = LOCALES.filter((locale) => locale !== DEFAULT_LOCALE);

/** Each language named in itself, as the language menu lists it. */
export const LANGUAGE_NAMES: Record<Locale, string> = {
  en: "English",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
  pt: "Português",
};

/** The app's Portuguese is Brazilian, so the site's is too. */
export const HTML_LANG: Record<Locale, string> = {
  en: "en",
  es: "es",
  fr: "fr",
  de: "de",
  pt: "pt-BR",
};

export const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  es: "es_LA",
  fr: "fr_FR",
  de: "de_DE",
  pt: "pt_BR",
};

export const isLocale = (value: unknown): value is Locale =>
  typeof value === "string" && (LOCALES as readonly string[]).includes(value);

/** The language a page is in, from the URL Astro resolved it against. */
export const localeOf = (astro: { currentLocale?: string | undefined }): Locale =>
  isLocale(astro.currentLocale) ? astro.currentLocale : DEFAULT_LOCALE;

/** "/blog/" in Spanish is "/es/blog/"; English keeps the bare path. */
export const localizePath = (locale: Locale, path: string): string =>
  locale === DEFAULT_LOCALE ? path : `/${locale}${path}`;

/** "/es/blog/" back to "/blog/", so the same page can be linked in another language. */
export const unlocalizePath = (pathname: string): string => {
  const [, first, ...rest] = pathname.split("/");
  return isLocale(first) && first !== DEFAULT_LOCALE ? `/${rest.join("/")}` : pathname;
};

/** What reviews and coverage are written in, which takes in Italian. The site does not. */
export type WrittenLanguage = Locale | "it";

/** `translatedFrom` in the reviews data names a language in English. */
export const LOCALE_BY_ENGLISH_NAME: Record<string, WrittenLanguage> = {
  English: "en",
  Spanish: "es",
  French: "fr",
  German: "de",
  Portuguese: "pt",
  Italian: "it",
};
