import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { getPublishedPostBySlug, listPublishedPosts } from "../cms-db.server";

// Public blog data: published posts only.

export const getPublishedPosts = createServerFn({ method: "GET" }).handler(async () => {
  try {
    return await listPublishedPosts();
  } catch (error) {
    console.error("Loading published posts failed:", error);
    return [];
  }
});

export const getPostBySlug = createServerFn({ method: "GET" })
  .inputValidator(z.object({ slug: z.string().min(1).max(120) }))
  .handler(async ({ data }) => {
    const post = await getPublishedPostBySlug(data.slug);
    if (!post) return null;
    // A few related posts for the "Keep reading" section.
    const others = (await listPublishedPosts(12)).filter((p) => p.id !== post.id);
    const related = [
      ...others.filter((p) => post.category && p.category === post.category),
      ...others.filter((p) => !post.category || p.category !== post.category),
    ].slice(0, 3);
    return { post, related };
  });
