import { en, type Dictionary } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { de } from "./de";
import { pt } from "./pt";
import { localeOf, type Locale } from "./locales";

export * from "./locales";
export type { Dictionary };

const DICTIONARIES: Record<Locale, Dictionary> = { en, es, fr, de, pt };

export const dictionary = (locale: Locale): Dictionary => DICTIONARIES[locale];

/** The page's language and its strings, from inside any page or component. */
export const useLocale = (astro: { currentLocale?: string | undefined }) => {
  const locale = localeOf(astro);
  return { locale, t: DICTIONARIES[locale] };
};

/** "{count} views" with { count: "1.2K" } → "1.2K views". */
export const fill = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );

/**
 * A template cut at its placeholders, so markup can stand in for one:
 * "Rated {average} from {count}" → ["Rated ", {slot: "average"}, " from ", {slot: "count"}].
 */
export const slots = (template: string): (string | { slot: string })[] =>
  template
    .split(/(\{\w+\})/)
    .filter(Boolean)
    .map((part) => (/^\{\w+\}$/.test(part) ? { slot: part.slice(1, -1) } : part));

/** "Now on **desktop**!" → ["Now on ", "desktop", "!"]: odd indexes are the emphasised words. */
export const emphasis = (text: string): string[] => text.split("**");
