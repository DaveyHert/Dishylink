import type { APIContext } from "astro";
import { feed } from "../../views/rss";
import { isLocale } from "../../i18n/locales";
import { prefixedLocalePaths } from "../../i18n/paths";

export const getStaticPaths = prefixedLocalePaths;

export const GET = (context: APIContext) =>
  feed(context, isLocale(context.params.lang) ? context.params.lang : "en");
