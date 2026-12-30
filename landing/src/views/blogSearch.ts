import { listedPosts, postSlug, type Post } from "../data/blog";
import { dictionary, type Locale } from "../i18n";

/** The words the blog page searches for one language, by post slug. */
export async function searchIndex(locale: Locale) {
  const { topicNames } = dictionary(locale).blog;
  const searchText = (post: Post) =>
    [
      post.data.title,
      post.data.description,
      ...post.data.tags.map((topic) => topicNames[topic] ?? topic),
      post.body ?? "",
    ]
      .join(" ")
      .toLocaleLowerCase(locale)
      .replace(/[^\p{L}\p{N}.]+/gu, " ");
  const posts = await listedPosts(locale);
  return Response.json(Object.fromEntries(posts.map((post) => [postSlug(post), searchText(post)])));
}
