import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { EventCarousel } from "@/components/event-carousel";
import { EventCard } from "@/components/EventCard";
import { MapPin, Calendar, ArrowRight } from "lucide-react";
import { getPublicEvents } from "@/lib/api/events.functions";
import { getEventsPageContent } from "@/lib/api/events-page.functions";
import { resolveImage } from "@/lib/site-assets";

type PublicEvent = NonNullable<Awaited<ReturnType<typeof getPublicEvents>>["featured"]>;

const absolute = (url: string) => (url.startsWith("http") ? url : `${SITE}${url}`);

const SITE = "https://www.panafricanwomenprojects.org";

export const Route = createFileRoute("/events")({
  loader: async () => {
    const [events, page] = await Promise.all([getPublicEvents(), getEventsPageContent()]);
    return { ...events, page };
  },
  head: ({ loaderData }) => {
    const featured = loaderData?.featured;
    const page = loaderData?.page;
    const title = featured
      ? `${featured.title} — Events | PAWP`
      : `Events — ${[page?.hero.title, page?.hero.highlight].filter(Boolean).join(" ").replace(/\.$/, "") || "Pan African Women Projects"} | PAWP`;
    const description = featured
      ? featured.summary || `Join ${featured.title}${featured.location ? ` in ${featured.location}` : ""} — a Pan African Women Projects event.`
      : page?.hero.intro || "Events, conferences and award ceremonies from Pan African Women Projects across Africa.";
    const image = absolute(featured?.coverImage || resolveImage(page?.hero.image));
    const jsonLd = (loaderData?.upcoming ?? []).map((e) => ({
      "@context": "https://schema.org",
      "@type": "Event",
      name: e.title,
      description: e.summary || undefined,
      startDate: e.startsAt,
      endDate: e.endsAt ?? undefined,
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: e.location ? { "@type": "Place", name: e.location, address: e.location } : undefined,
      image: e.coverImage ? [e.coverImage] : undefined,
      url: `${SITE}/events#${e.slug}`,
      organizer: { "@type": "Organization", name: "Pan African Women Projects", url: SITE },
      ...(e.registrationUrl ? { offers: { "@type": "Offer", url: e.registrationUrl, availability: "https://schema.org/InStock" } } : {}),
    }));
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:image", content: image },
        { property: "og:url", content: `${SITE}/events` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `${SITE}/events` }],
      scripts: jsonLd.length ? [{ type: "application/ld+json", children: JSON.stringify(jsonLd.length === 1 ? jsonLd[0] : jsonLd) }] : [],
    };
  },
  component: EventsPage,
});

// Dates are shown in West Africa Time so server and browser render the same text.
const TZ = "Africa/Lagos";
function formatEventDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: TZ });
}
function formatEventTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: TZ }) + " WAT";
}
function formatEventRange(e: PublicEvent) {
  if (e.dateLabel) return e.dateLabel;
  const start = formatEventDate(e.startsAt);
  const end = e.endsAt ? formatEventDate(e.endsAt) : start;
  return end === start ? start : `${start} – ${end}`;
}

/** Counts down to target. Renders "--" until mounted, so SSR and hydration match. */
function useCountdown(target: Date | null) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  if (!target) return null;
  if (now === null) return { done: false, d: "--", h: "--", m: "--", s: "--" };
  const diff = Math.max(0, target.getTime() - now);
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    done: diff === 0,
    d: pad(Math.floor(diff / 86400000)),
    h: pad(Math.floor((diff / 3600000) % 24)),
    m: pad(Math.floor((diff / 60000) % 60)),
    s: pad(Math.floor((diff / 1000) % 60)),
  };
}

function toCardEvent(e: PublicEvent) {
  return {
    id: e.slug,
    title: e.title,
    date: formatEventRange(e),
    location: e.location,
    theme: e.theme,
    preview: e.summary,
    content: e.contentHtml ? <div className="post-content" dangerouslySetInnerHTML={{ __html: e.contentHtml }} /> : null,
    gallery: [
      ...(e.coverImage && !e.gallery.some((g) => g.url === e.coverImage) ? [{ url: e.coverImage, alt: e.coverImageAlt }] : []),
      ...e.gallery,
    ],
    awardees: e.highlights,
    awardeesTitle: e.highlightsTitle,
    download: e.attachmentUrl || undefined,
    downloadLabel: e.attachmentLabel,
  };
}

function EventsPage() {
  const { featured, upcoming, past, page } = Route.useLoaderData();
  const others = upcoming.filter((e) => e.id !== featured?.id);
  const countdown = useCountdown(featured ? new Date(featured.startsAt) : null);
  const showCountdown = countdown && !countdown.done;

  return (
    <>
      <section className="relative pt-40 pb-32 text-white overflow-hidden">
        <img src={featured?.coverImage || resolveImage(page.hero.image)} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/70 to-primary" />
        <div className="container-pa relative">
          {featured ? (
            <>
              <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Upcoming Event</div>
              <h1 className="mt-4 text-4xl md:text-7xl font-display leading-[0.95] max-w-5xl text-balance">{featured.title}</h1>
              {featured.theme && <p className="mt-5 text-xl md:text-2xl italic text-gold/90 max-w-3xl">“{featured.theme}”</p>}
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-white/85">
                <span className="inline-flex items-center gap-2"><Calendar className="h-5 w-5 text-gold" /> {formatEventRange(featured)} · {formatEventTime(featured.startsAt)}</span>
                {featured.location && <span className="inline-flex items-center gap-2"><MapPin className="h-5 w-5 text-gold" /> {featured.location}</span>}
              </div>
            </>
          ) : (
            <>
              <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">{page.hero.kicker}</div>
              <h1 className="mt-4 text-5xl md:text-8xl font-display leading-[0.95] max-w-5xl text-balance">
                {page.hero.title} {page.hero.highlight && <span className="italic text-gold">{page.hero.highlight}</span>}
              </h1>
              {page.hero.intro && <p className="mt-6 max-w-2xl text-xl text-white/85">{page.hero.intro}</p>}
            </>
          )}

          {showCountdown && (
            <div className="mt-12 grid grid-cols-4 gap-3 max-w-xl">
              {[
                { v: countdown.d, l: "Days" },
                { v: countdown.h, l: "Hours" },
                { v: countdown.m, l: "Min" },
                { v: countdown.s, l: "Sec" },
              ].map((x) => (
                <div key={x.l} className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur p-4 text-center">
                  <div className="text-3xl md:text-5xl font-display text-gold tabular-nums">{x.v}</div>
                  <div className="mt-1 text-[10px] uppercase tracking-widest text-white/70">{x.l}</div>
                </div>
              ))}
            </div>
          )}

          {featured?.registrationUrl && (
            <a href={featured.registrationUrl} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 font-semibold text-gold-foreground hover:bg-gold/90 transition-colors shadow-lg">
              Register to attend <ArrowRight className="h-5 w-5" />
            </a>
          )}
        </div>
      </section>

      {/* Featured Upcoming Event */}
      {(featured || (page.flyer.show && page.flyer.image)) && (
      <section id={featured?.slug} className="py-20 bg-white scroll-mt-24">
        <div className="container-pa">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center space-x-2 bg-primary/5 border border-primary/10 px-5 py-2 rounded-full mb-6">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                </span>
                <span className="text-xs uppercase tracking-[0.2em] text-primary font-bold">{featured ? "Featured Upcoming Event" : page.flyer.label}</span>
              </div>
            </div>
            {featured ? (
              <>
                {featured.coverImage && (
                  <div className="rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                    <img src={featured.coverImage} alt={featured.coverImageAlt || featured.title} className="w-full h-auto object-contain" />
                  </div>
                )}
                {featured.summary && <p className="mt-10 text-xl text-muted-foreground text-center max-w-3xl mx-auto">{featured.summary}</p>}
                {featured.contentHtml && (
                  <div className="post-content mt-10 text-lg" dangerouslySetInnerHTML={{ __html: featured.contentHtml }} />
                )}
                {featured.gallery.length > 0 && (
                  <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4">
                    {featured.gallery.map((g, i) => (
                      <img key={i} src={g.url} alt={g.alt || `${featured.title} photo ${i + 1}`} className="aspect-square w-full rounded-xl object-cover shadow-sm" loading="lazy" />
                    ))}
                  </div>
                )}
                {featured.registrationUrl && (
                  <div className="mt-10 text-center">
                    <a href={featured.registrationUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
                      Register to attend <ArrowRight className="h-5 w-5" />
                    </a>
                  </div>
                )}
              </>
            ) : (
              <div className="rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                <img src={resolveImage(page.flyer.image)} alt={page.flyer.alt} className="w-full h-auto object-contain" />
              </div>
            )}
          </div>
        </div>
      </section>
      )}

      {/* More upcoming events */}
      {others.length > 0 && (
        <section className="py-20 bg-white border-t border-border">
          <div className="container-pa">
            <h2 className="text-4xl font-display text-primary text-center mb-12">More Upcoming Events</h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
              {others.map((e) => (
                <article key={e.id} id={e.slug} className="scroll-mt-28 rounded-3xl border border-border bg-card overflow-hidden shadow-sm flex flex-col">
                  {e.coverImage && <img src={e.coverImage} alt={e.coverImageAlt || e.title} className="aspect-[4/3] w-full object-cover" loading="lazy" />}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-gold uppercase tracking-wider">
                      <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {formatEventRange(e)}</span>
                      {e.location && <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {e.location}</span>}
                    </div>
                    <h3 className="mt-3 text-2xl font-display text-primary">{e.title}</h3>
                    {e.theme && <p className="mt-1 italic text-muted-foreground">“{e.theme}”</p>}
                    {e.summary && <p className="mt-3 text-muted-foreground">{e.summary}</p>}
                    {e.registrationUrl && (
                      <a href={e.registrationUrl} target="_blank" rel="noopener noreferrer" className="mt-auto pt-6 inline-flex items-center gap-2 font-semibold text-primary hover:text-gold">
                        Register to attend <ArrowRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Past Events Directory */}
      {past.length > 0 && (
      <section className="py-24 bg-secondary">
        <div className="container-pa">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-5xl font-display text-primary">{page.past.title}</h2>
            {page.past.intro && <p className="mt-4 text-lg text-muted-foreground">{page.past.intro}</p>}
          </div>

          <div className="max-w-5xl mx-auto flex flex-col gap-8">
            {past.map(toCardEvent).map((event, index) => (
              <EventCard key={event.id} event={event} index={index} />
            ))}
          </div>
        </div>
      </section>
      )}

      <EventCarousel content={page.carousel} />
    </>
  );
}
