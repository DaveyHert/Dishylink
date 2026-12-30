import type { APIContext } from "astro";
import { searchIndex } from "../../../views/blogSearch";
import { isLocale } from "../../../i18n/locales";
import { prefixedLocalePaths } from "../../../i18n/paths";

export const getStaticPaths = prefixedLocalePaths;

export const GET = (context: APIContext) =>
  searchIndex(isLocale(context.params.lang) ? context.params.lang : "en");
