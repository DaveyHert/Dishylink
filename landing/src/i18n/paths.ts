import { PREFIXED_LOCALES } from "./locales";

/** getStaticPaths for a page that exists once per prefixed language. */
export const prefixedLocalePaths = () => PREFIXED_LOCALES.map((lang) => ({ params: { lang } }));
