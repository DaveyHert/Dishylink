import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { listedPosts, postPath } from "../data/blog";
import { dictionary, type Locale } from "../i18n";

/** A feed of one language's posts. */
export async function feed(context: APIContext, locale: Locale) {
  const t = dictionary(locale);
  const posts = await listedPosts(locale);
  return rss({
    title: t.meta.rssTitle,
    description: t.blog.description,
    site: context.site ?? "https://dishylink.com",
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishDate,
      link: postPath(post),
    })),
  });
}
