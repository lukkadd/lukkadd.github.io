import { getCollection, type CollectionEntry } from "astro:content";
import type { PostSummary } from "./post-summary";

export const toSummary = ({ id, data }: CollectionEntry<"blog">): PostSummary => ({
  id,
  number: data.number,
  title: data.title,
  description: data.description,
  author: data.author,
  publishDate: data.publishDate.toISOString(),
  image: data.image,
  tags: data.tags.map((tag) => tag.id),
  related: data.relatedUrls.map((post) => post.id),
});

/** All posts, newest first. */
export async function getSortedPosts() {
  const posts = await getCollection("blog");
  return posts.toSorted(
    (a, b) =>
      b.data.publishDate.getTime() - a.data.publishDate.getTime() ||
      b.data.number - a.data.number,
  );
}
