// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Static output: every page is HTML on disk at build time, so no secret can leak
// into a page. The only server code is the /api Worker (worker/index.ts).
export default defineConfig({
  site: "https://dishylink.com",
  output: "static",
  // Mirrors src/i18n/locales.ts. English stays at the root so no existing URL moves.
  i18n: {
    locales: ["en", "es", "fr", "de", "pt"],
    defaultLocale: "en",
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/admin"),
      i18n: {
        defaultLocale: "en",
        locales: { en: "en", es: "es", fr: "fr", de: "de", pt: "pt-BR" },
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
