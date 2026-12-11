import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { requireAdmin, runAdmin } from "../admin-run.server";
import { deleteSiteContent, getSiteContent, setSiteContent } from "../cms-db.server";
import { DEFAULT_EVENTS_PAGE, EVENTS_PAGE_KEY, withEventsPageDefaults, type EventsPageContent } from "../events-page-content";

async function load() {
  const saved = await getSiteContent<Partial<EventsPageContent>>(EVENTS_PAGE_KEY);
  return { content: withEventsPageDefaults(saved?.data), updatedAt: saved?.updatedAt ?? null, customised: !!saved };
}

/** Public: Events page and homepage carousel. Falls back to the built-in content. */
export const getEventsPageContent = createServerFn({ method: "GET" }).handler(async () => {
  try {
    return (await load()).content;
  } catch (error) {
    console.error("Loading events page content failed:", error);
    return DEFAULT_EVENTS_PAGE;
  }
});

const token = z.string().min(1).max(500);
const text = (max = 300) => z.string().trim().max(max);
const imageRef = z
  .string()
  .trim()
  .max(1000)
  .refine((v) => v === "" || /^asset:[\w-]+$/.test(v) || /^https:\/\//i.test(v), "Invalid image");

const schema = z.object({
  hero: z.object({ kicker: text(80), title: text(150), highlight: text(150), intro: text(600), image: imageRef }),
  flyer: z.object({ show: z.boolean(), label: text(80), image: imageRef, alt: text(300) }),
  past: z.object({ title: text(150), intro: text(600) }),
  carousel: z.object({
    kicker: text(80),
    title: text(150),
    highlight: text(150),
    buttonLabel: text(60),
    images: z.array(z.object({ src: imageRef, alt: text(300) })).max(60),
  }),
});

export const adminGetEventsPage = createServerFn({ method: "POST" })
  .inputValidator(z.object({ token }))
  .handler(({ data }) => runAdmin(async () => (requireAdmin(data.token), load())));

export const adminSaveEventsPage = createServerFn({ method: "POST" })
  .inputValidator(z.object({ token, content: schema }))
  .handler(({ data }) =>
    runAdmin(async () => {
      requireAdmin(data.token);
      const content: EventsPageContent = {
        ...data.content,
        carousel: { ...data.content.carousel, images: data.content.carousel.images.filter((i) => i.src) },
      };
      const updatedAt = await setSiteContent(EVENTS_PAGE_KEY, content);
      return { content, updatedAt, customised: true };
    }),
  );

export const adminResetEventsPage = createServerFn({ method: "POST" })
  .inputValidator(z.object({ token }))
  .handler(({ data }) =>
    runAdmin(async () => {
      requireAdmin(data.token);
      await deleteSiteContent(EVENTS_PAGE_KEY);
      return { content: DEFAULT_EVENTS_PAGE, updatedAt: null, customised: false };
    }),
  );
