import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// The privacy policy lives at the repo root so GitHub shows it beside the code.
// The /privacy page renders that same file, so the two can never disagree.
const policies = defineCollection({
  loader: glob({ pattern: "PRIVACY.md", base: ".." }),
});

// Same for the changelog: /changelog renders the root CHANGELOG.md, so a release
// note is written once and shows on GitHub and the site alike.
const changelog = defineCollection({
  loader: glob({ pattern: "CHANGELOG.md", base: ".." }),
});

// The changelog's other languages, one file per language code (es.md, fr.md, …).
const changelogTranslations = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/changelog" }),
});

// The policy's other languages, one file per language code (es.md, fr.md, …).
const privacy = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/privacy" }),
});

// English posts sit at the top level; each translation sits under its language's
// folder with the same file name, so "es/<slug>" is the Spanish copy of "<slug>".
const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      /** Keeps the description off the post page; listings and search snippets still use it. */
      hideSubtitle: z.boolean().default(false),
      publishDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** Who a cover belongs to when it is not ours, shown under it as "Image Credit: …". */
      coverCredit: z.string().optional(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
      /** Translations only: the hash of the English file it was translated from (see data/blog.ts). */
      sourceHash: z.string().optional(),
    }),
});

export const collections = { policies, privacy, changelog, changelogTranslations, blog };
