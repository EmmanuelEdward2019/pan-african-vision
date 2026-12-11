import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { isServerAdminToken } from "../admin-auth.server";
import {
  deleteEvent,
  deleteMediaRow,
  deletePost,
  getEventById,
  listAllEvents,
  saveEvent,
  getOverviewStats,
  getPostById,
  listAllPosts,
  listMedia,
  savePost,
  updateMediaAlt,
} from "../cms-db.server";
import { setSubmissionStatus } from "../db.server";
import { sanitizePostHtml, toPlainText } from "../sanitize.server";
import { slugify } from "../slug";

// Admin-only CMS endpoints. Every call carries the admin token and is checked
// server-side against ADMIN_TOKEN.

const token = z.string().min(1).max(500);

class Unauthorized extends Error {}

function requireAdmin(t: string) {
  if (!isServerAdminToken(t)) throw new Unauthorized("Unauthorized");
}

async function run<T>(fn: () => Promise<T>) {
  try {
    return { ok: true as const, data: await fn() };
  } catch (error) {
    if (error instanceof Unauthorized) return { ok: false as const, error: "unauthorized" };
    console.error("CMS request failed:", error);
    return { ok: false as const, error: error instanceof Error ? error.message : "Request failed" };
  }
}

// ─── Overview ───

export const getOverview = createServerFn({ method: "POST" })
  .inputValidator(z.object({ token }))
  .handler(({ data }) => run(async () => (requireAdmin(data.token), getOverviewStats())));

// ─── Posts ───

export const adminListPosts = createServerFn({ method: "POST" })
  .inputValidator(z.object({ token }))
  .handler(({ data }) => run(async () => (requireAdmin(data.token), listAllPosts())));

export const adminGetPost = createServerFn({ method: "POST" })
  .inputValidator(z.object({ token, id: z.string().regex(/^\d+$/) }))
  .handler(({ data }) =>
    run(async () => {
      requireAdmin(data.token);
      const post = await getPostById(data.id);
      if (!post) throw new Error("Post not found");
      return post;
    }),
  );

const postSchema = z.object({
  id: z.string().regex(/^\d+$/).optional(),
  title: z.string().trim().min(1, "Title is required").max(200),
  slug: z.string().max(100).default(""),
  contentHtml: z.string().max(500_000).default(""),
  excerpt: z.string().max(600).default(""),
  featuredImage: z.string().max(1000).default(""),
  featuredImageAlt: z.string().max(300).default(""),
  category: z.string().trim().max(60).default(""),
  tags: z.array(z.string().trim().min(1).max(40)).max(20).default([]),
  status: z.enum(["draft", "published"]),
  seoTitle: z.string().max(120).default(""),
  metaDescription: z.string().max(320).default(""),
  focusKeyword: z.string().max(100).default(""),
  author: z.string().max(100).default(""),
  publishedAt: z.string().datetime({ offset: true }).nullable().default(null),
});

export const adminSavePost = createServerFn({ method: "POST" })
  .inputValidator(z.object({ token, post: postSchema }))
  .handler(({ data }) =>
    run(async () => {
      requireAdmin(data.token);
      const p = data.post;
      const imageUrl = p.featuredImage.trim();
      if (imageUrl && !/^https:\/\//i.test(imageUrl)) throw new Error("Featured image must be an https:// URL");
      return savePost({
        ...p,
        slug: slugify(p.slug || p.title) || `post-${Date.now()}`,
        contentHtml: sanitizePostHtml(p.contentHtml),
        excerpt: toPlainText(p.excerpt),
        featuredImage: imageUrl,
        featuredImageAlt: toPlainText(p.featuredImageAlt),
        seoTitle: toPlainText(p.seoTitle),
        metaDescription: toPlainText(p.metaDescription),
        focusKeyword: toPlainText(p.focusKeyword),
        author: toPlainText(p.author),
        tags: [...new Set(p.tags.map((t) => toPlainText(t)).filter(Boolean))],
        publishedAt: p.publishedAt,
      });
    }),
  );

export const adminDeletePost = createServerFn({ method: "POST" })
  .inputValidator(z.object({ token, id: z.string().regex(/^\d+$/) }))
  .handler(({ data }) => run(async () => (requireAdmin(data.token), deletePost(data.id))));

// ─── Media ───

export const adminListMedia = createServerFn({ method: "POST" })
  .inputValidator(z.object({ token }))
  .handler(({ data }) => run(async () => (requireAdmin(data.token), listMedia())));

export const adminUpdateMediaAlt = createServerFn({ method: "POST" })
  .inputValidator(z.object({ token, id: z.string().regex(/^\d+$/), alt: z.string().max(300) }))
  .handler(({ data }) =>
    run(async () => (requireAdmin(data.token), updateMediaAlt(data.id, toPlainText(data.alt)))),
  );

export const adminDeleteMedia = createServerFn({ method: "POST" })
  .inputValidator(z.object({ token, id: z.string().regex(/^\d+$/) }))
  .handler(({ data }) =>
    run(async () => {
      requireAdmin(data.token);
      const row = await deleteMediaRow(data.id);
      if (row) {
        const { del } = await import("@vercel/blob");
        await del(row.url);
      }
    }),
  );

// ─── Submissions ───

export const adminSetSubmissionStatus = createServerFn({ method: "POST" })
  .inputValidator(z.object({ token, id: z.string().regex(/^\d+$/), status: z.enum(["new", "handled"]) }))
  .handler(({ data }) =>
    run(async () => (requireAdmin(data.token), setSubmissionStatus(data.id, data.status))),
  );

// ─── Events ───

export const adminListEvents = createServerFn({ method: "POST" })
  .inputValidator(z.object({ token }))
  .handler(({ data }) => run(async () => (requireAdmin(data.token), listAllEvents())));

export const adminGetEvent = createServerFn({ method: "POST" })
  .inputValidator(z.object({ token, id: z.string().regex(/^\d+$/) }))
  .handler(({ data }) =>
    run(async () => {
      requireAdmin(data.token);
      const ev = await getEventById(data.id);
      if (!ev) throw new Error("Event not found");
      return ev;
    }),
  );

const httpsUrl = z.string().trim().max(1000).refine((u) => !u || /^https:\/\//i.test(u), "Must be an https:// link");

const eventSchema = z.object({
  id: z.string().regex(/^\d+$/).optional(),
  title: z.string().trim().min(1, "Title is required").max(200),
  theme: z.string().max(200).default(""),
  summary: z.string().max(600).default(""),
  contentHtml: z.string().max(500_000).default(""),
  location: z.string().max(200).default(""),
  startsAt: z.string().datetime({ offset: true }),
  endsAt: z.string().datetime({ offset: true }).nullable().default(null),
  coverImage: httpsUrl.default(""),
  coverImageAlt: z.string().max(300).default(""),
  gallery: z.array(z.object({ url: httpsUrl, alt: z.string().max(300).default("") })).max(100).default([]),
  registrationUrl: httpsUrl.default(""),
  featured: z.boolean().default(false),
  status: z.enum(["draft", "published"]),
  dateLabel: z.string().max(80).default(""),
  highlightsTitle: z.string().max(120).default(""),
  highlights: z.array(z.object({ url: httpsUrl, alt: z.string().max(300).default("") })).max(100).default([]),
  attachmentUrl: httpsUrl.default(""),
  attachmentLabel: z.string().max(80).default(""),
});

export const adminSaveEvent = createServerFn({ method: "POST" })
  .inputValidator(z.object({ token, event: eventSchema }))
  .handler(({ data }) =>
    run(async () => {
      requireAdmin(data.token);
      const e = data.event;
      if (e.endsAt && new Date(e.endsAt) < new Date(e.startsAt)) throw new Error("The end date must be after the start date.");
      return saveEvent({
        ...e,
        slug: slugify(e.title) || `event-${Date.now()}`,
        title: toPlainText(e.title),
        theme: toPlainText(e.theme),
        summary: toPlainText(e.summary),
        location: toPlainText(e.location),
        contentHtml: sanitizePostHtml(e.contentHtml),
        coverImageAlt: toPlainText(e.coverImageAlt),
        gallery: e.gallery.filter((g) => g.url).map((g) => ({ url: g.url, alt: toPlainText(g.alt) })),
        dateLabel: toPlainText(e.dateLabel),
        highlightsTitle: toPlainText(e.highlightsTitle),
        highlights: e.highlights.filter((g) => g.url).map((g) => ({ url: g.url, alt: toPlainText(g.alt) })),
        attachmentLabel: toPlainText(e.attachmentLabel),
      });
    }),
  );

export const adminDeleteEvent = createServerFn({ method: "POST" })
  .inputValidator(z.object({ token, id: z.string().regex(/^\d+$/) }))
  .handler(({ data }) => run(async () => (requireAdmin(data.token), deleteEvent(data.id))));
