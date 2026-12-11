import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { isServerAdminToken } from "../admin-auth.server";
import { ACTIVITY_ICONS, CAMPAIGN_CONTENT_KEY, DEFAULT_CAMPAIGN, withDefaults, type CampaignContent } from "../campaign-content";
import { deleteSiteContent, getSiteContent, setSiteContent } from "../cms-db.server";
import { sanitizePostHtml } from "../sanitize.server";

// Content of the 20 Million Women Voters Drive page.

async function loadCampaign() {
  const saved = await getSiteContent<Partial<CampaignContent>>(CAMPAIGN_CONTENT_KEY);
  return { content: withDefaults(saved?.data), updatedAt: saved?.updatedAt ?? null, customised: !!saved };
}

/** Public: the page and the News listing read this. Falls back to the built-in content. */
export const getCampaignContent = createServerFn({ method: "GET" }).handler(async () => {
  try {
    return (await loadCampaign()).content;
  } catch (error) {
    console.error("Loading campaign content failed:", error);
    return DEFAULT_CAMPAIGN;
  }
});

// ─── Admin ───

const token = z.string().min(1).max(500);

const text = (max = 300) => z.string().trim().max(max);
// Bundled photo ("asset:key"), uploaded image (https) or a file served by the site ("/...").
const imageRef = z
  .string()
  .trim()
  .max(1000)
  .refine((v) => v === "" || /^asset:[\w-]+$/.test(v) || /^https:\/\//i.test(v) || /^\/[\w./-]+$/.test(v), "Invalid image");
const mediaSrc = z
  .string()
  .trim()
  .max(1000)
  .refine((v) => /^https:\/\//i.test(v) || /^\/[\w./-]+$/.test(v), "Media files must be an https:// link or a site path");
const httpsOrEmpty = z.string().trim().max(1000).refine((v) => v === "" || /^https:\/\//i.test(v), "Must be an https:// link");
const heading = z.object({ kicker: text(120), title: text(200) });

const campaignSchema = z.object({
  listing: z.object({ title: text(300).min(1), category: text(100), date: text(100), location: text(150), excerpt: text(600), image: imageRef }),
  seo: z.object({ title: text(200), description: text(400) }),
  hero: z.object({
    badge: text(120), title: text(200).min(1), intro: text(800), location: text(150), dates: text(150),
    image: imageRef, imageAlt: text(300), taglines: z.array(text(60)).max(8),
  }),
  asSeenOn: z.array(text(80)).max(30),
  stats: z.array(z.object({ value: text(30), label: text(80) })).max(8),
  storyHtml: z.string().max(200_000),
  sideImage: z.object({ src: imageRef, alt: text(300) }),
  objectives: z.array(text(400)).max(20),
  coverage: z.object({ text: text(400), zones: z.array(text(80)).max(20) }),
  speakersHeading: heading,
  speakers: z.array(z.object({ name: text(150), role: text(300), image: imageRef })).max(30),
  mediaHeading: heading,
  mediaLink: z.object({ label: text(80), url: httpsOrEmpty }),
  media: z
    .array(
      z.discriminatedUnion("kind", [
        z.object({ kind: z.literal("youtube"), outlet: text(100), title: text(300), youtubeId: z.string().regex(/^[\w-]{11}$/, "Invalid YouTube link") }),
        z.object({ kind: z.literal("video"), outlet: text(100), title: text(300), src: mediaSrc, poster: imageRef }),
        z.object({ kind: z.literal("audio"), outlet: text(100), title: text(300), src: mediaSrc, link: httpsOrEmpty }),
      ]),
    )
    .max(40),
  activitiesHeading: heading,
  activities: z.array(z.object({ icon: z.enum(ACTIVITY_ICONS), title: text(120), text: text(400) })).max(30),
  galleryHeading: heading,
  gallery: z.array(z.object({ src: imageRef, alt: text(300), tall: z.boolean() })).max(100),
  impact: z.object({ kicker: text(120), title: text(200), highlight: text(200), items: z.array(text(400)).max(20) }),
  cta: z.object({ title: text(200), text: text(600) }),
});

class Unauthorized extends Error {}
function requireAdmin(t: string) {
  if (!isServerAdminToken(t)) throw new Unauthorized("Unauthorized");
}
async function run<T>(fn: () => Promise<T>) {
  try {
    return { ok: true as const, data: await fn() };
  } catch (error) {
    if (error instanceof Unauthorized) return { ok: false as const, error: "unauthorized" };
    console.error("Campaign request failed:", error);
    return { ok: false as const, error: error instanceof Error ? error.message : "Request failed" };
  }
}

export const adminGetCampaign = createServerFn({ method: "POST" })
  .inputValidator(z.object({ token }))
  .handler(({ data }) => run(async () => (requireAdmin(data.token), loadCampaign())));

export const adminSaveCampaign = createServerFn({ method: "POST" })
  .inputValidator(z.object({ token, content: campaignSchema }))
  .handler(({ data }) =>
    run(async () => {
      requireAdmin(data.token);
      const content: CampaignContent = {
        ...data.content,
        // Drop empty rows left in the form.
        hero: { ...data.content.hero, taglines: data.content.hero.taglines.filter(Boolean) },
        asSeenOn: data.content.asSeenOn.filter(Boolean),
        stats: data.content.stats.filter((s) => s.value || s.label),
        objectives: data.content.objectives.filter(Boolean),
        coverage: { ...data.content.coverage, zones: data.content.coverage.zones.filter(Boolean) },
        speakers: data.content.speakers.filter((s) => s.name),
        activities: data.content.activities.filter((a) => a.title),
        gallery: data.content.gallery.filter((g) => g.src),
        impact: { ...data.content.impact, items: data.content.impact.items.filter(Boolean) },
        storyHtml: sanitizePostHtml(data.content.storyHtml),
      };
      const updatedAt = await setSiteContent(CAMPAIGN_CONTENT_KEY, content);
      return { content, updatedAt, customised: true };
    }),
  );

/** Discard edits and go back to the original page content. */
export const adminResetCampaign = createServerFn({ method: "POST" })
  .inputValidator(z.object({ token }))
  .handler(({ data }) =>
    run(async () => {
      requireAdmin(data.token);
      await deleteSiteContent(CAMPAIGN_CONTENT_KEY);
      return { content: DEFAULT_CAMPAIGN, updatedAt: null, customised: false };
    }),
  );
