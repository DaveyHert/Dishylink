import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { getCollection, type CollectionEntry } from "astro:content";
import { BLOG } from "../constants";
import {
  DEFAULT_LOCALE,
  HTML_LANG,
  PREFIXED_LOCALES,
  isLocale,
  localizePath,
  type Locale,
} from "../i18n/locales";

export type Post = CollectionEntry<"blog">;

/** Dot colours for the topic filter, which lists the known topics in this order. */
const TOPIC_COLOURS: Record<string, string> = {
  Windows: "#4c8dff",
  macOS: "#c084fc",
  Browser: "#2dd4bf",
  Docker: "#38bdf8",
  Satellites: "#f59e42",
  Phone: "#a3d65c",
  Desktop: "#e8c547",
  News: "#fb7185",
};

export const topicColour = (topic: string) => TOPIC_COLOURS[topic] ?? "var(--color-ink-3)";

/** Every tag the posts use: known topics first, then the rest by name. */
export const topicsOf = (posts: Post[]) => {
  const inUse = new Set(posts.flatMap((post) => post.data.tags));
  const known = Object.keys(TOPIC_COLOURS).filter((topic) => inUse.has(topic));
  const others = [...inUse].filter((topic) => !(topic in TOPIC_COLOURS)).sort();
  return [...known, ...others];
};

/** "es/starlink-web-app" is Spanish; an id with no folder is English. */
export const postLocale = (post: Post): Locale => {
  const folder = post.id.split("/")[0];
  return post.id.includes("/") && isLocale(folder) ? folder : DEFAULT_LOCALE;
};

/** The id without its language folder, shared by a post and its translations. */
export const postSlug = (post: Post) => post.id.split("/").at(-1) ?? post.id;

/** The post's path in English; Base.astro and postPath derive each language's copy from it. */
export const postEnglishPath = (post: Post) => `${BLOG}${postSlug(post)}/`;

export const postPath = (post: Post) => localizePath(postLocale(post), postEnglishPath(post));

/** Short enough to tell versions apart, and written into each translation's frontmatter. */
const hashOf = (post: Post) =>
  createHash("sha256")
    .update(readFileSync(post.filePath ?? ""))
    .digest("hex")
    .slice(0, 12);

/**
 * Every published English post must have a translation in each language whose
 * `sourceHash` matches the English file as it is now. Editing a post changes its
 * hash, so the build stops until the translations are brought up to date.
 */
function checkTranslations(posts: Post[]) {
  const byId = new Map(posts.map((post) => [post.id, post]));
  const problems: string[] = [];
  for (const english of posts.filter((post) => postLocale(post) === DEFAULT_LOCALE)) {
    if (english.data.draft) continue;
    const hash = hashOf(english);
    for (const locale of PREFIXED_LOCALES) {
      const translation = byId.get(`${locale}/${english.id}`);
      if (!translation) problems.push(`${locale}/${english.id}.md is missing`);
      else if (translation.data.sourceHash !== hash) {
        problems.push(
          `${locale}/${english.id}.md was translated from an older ${english.id}.md (sourceHash ${translation.data.sourceHash ?? "none"}, now ${hash})`,
        );
      }
    }
  }
  if (problems.length) {
    throw new Error(
      `Blog translations are out of date. Update them, then set sourceHash to the new value:\n  ${problems.join("\n  ")}`,
    );
  }
}

let checked = false;

/** Newest first, in one language. Drafts are listed under `astro dev` only and never reach a build. */
export async function listedPosts(locale: Locale = DEFAULT_LOCALE) {
  const all = await getCollection("blog");
  if (!checked) {
    checkTranslations(all);
    checked = true;
  }
  return all
    .filter((post) => postLocale(post) === locale && (import.meta.env.DEV || !post.data.draft))
    .sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf());
}

/** One page per post in a language, each carrying up to three others to read next. */
export async function postPages(locale: Locale) {
  const posts = await listedPosts(locale);
  return posts.map((post) => ({
    params: { slug: postSlug(post) },
    props: { post, others: posts.filter((other) => other.id !== post.id).slice(0, 3) },
  }));
}

const WORDS_PER_MINUTE = 220;

export const readingMinutes = (post: Post) =>
  Math.max(1, Math.round((post.body ?? "").split(/\s+/).length / WORDS_PER_MINUTE));

export const formatPostDate = (date: Date, locale: Locale = DEFAULT_LOCALE) =>
  new Intl.DateTimeFormat(HTML_LANG[locale], { dateStyle: "medium", timeZone: "UTC" }).format(date);
