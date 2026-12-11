// Editable parts of the Events page that are not individual events: the
// default banner and flyer (shown when no upcoming event is featured), the
// past-events heading and the "Moments of impact" photo carousel (also on the homepage).

export const EVENTS_PAGE_KEY = "page:events";

export type EventsPageContent = {
  hero: { kicker: string; title: string; highlight: string; intro: string; image: string };
  flyer: { show: boolean; label: string; image: string; alt: string };
  past: { title: string; intro: string };
  carousel: { kicker: string; title: string; highlight: string; buttonLabel: string; images: { src: string; alt: string }[] };
};

export const DEFAULT_EVENTS_PAGE: EventsPageContent = {
  hero: {
    kicker: "Events",
    title: "The Voice of",
    highlight: "Democracy.",
    intro: "A continental gathering on women's leadership, electoral integrity and civic empowerment across Africa.",
    image: "asset:eventHeader",
  },
  flyer: { show: true, label: "Featured Upcoming Event", image: "asset:eventFlyer2026", alt: "Pan African Event 2026" },
  past: {
    title: "Our Past Events & Legacy",
    intro:
      "Explore the milestones and landmark gatherings that have shaped the Pan African Women Projects over the years. Click on any event to view its full details and gallery.",
  },
  carousel: {
    kicker: "Event Gallery",
    title: "Moments of",
    highlight: "impact.",
    buttonLabel: "View Upcoming Events",
    images: Array.from({ length: 10 }, (_, i) => ({ src: `asset:eventGallery${i + 1}`, alt: `Pan African Women Projects event photo ${i + 1}` })),
  },
};

export function withEventsPageDefaults(saved: Partial<EventsPageContent> | null | undefined): EventsPageContent {
  if (!saved || typeof saved !== "object") return DEFAULT_EVENTS_PAGE;
  const out = { ...DEFAULT_EVENTS_PAGE } as Record<string, unknown>;
  for (const [k, v] of Object.entries(saved)) {
    const d = (DEFAULT_EVENTS_PAGE as Record<string, unknown>)[k];
    if (d && v && typeof v === "object" && !Array.isArray(v)) out[k] = { ...(d as object), ...v };
  }
  return out as EventsPageContent;
}
