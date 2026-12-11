import { createServerFn } from "@tanstack/react-start";

import { listPublishedEvents } from "../cms-db.server";

// Public events: published only, split into upcoming and past.
export const getPublicEvents = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const events = await listPublishedEvents();
    const now = Date.now();
    const isUpcoming = (e: (typeof events)[number]) => new Date(e.endsAt ?? e.startsAt).getTime() >= now;
    const upcoming = events.filter(isUpcoming).sort((a, b) => a.startsAt.localeCompare(b.startsAt));
    const past = events.filter((e) => !isUpcoming(e)); // already newest first
    const featured = upcoming.find((e) => e.featured) ?? upcoming[0] ?? null;
    return { featured, upcoming, past };
  } catch (error) {
    console.error("Loading events failed:", error);
    return { featured: null, upcoming: [], past: [] };
  }
});
