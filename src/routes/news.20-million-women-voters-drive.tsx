import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  MapPin,
  Users,
  Megaphone,
  Tv,
  Shirt,
  Smartphone,
  MessagesSquare,
  ShoppingBag,
  Music,
  IdCard,
  Handshake,
  Radio,
  PlayCircle,
  ExternalLink,
  CheckCircle2,
  Heart,
  X,
  ChevronLeft,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";
import { getCampaignContent } from "@/lib/api/campaign.functions";
import { CAMPAIGN_SLUG, resolveImage, type ActivityIcon, type CampaignContent, type CampaignMedia } from "@/lib/campaign-content";

const SITE = "https://www.panafricanwomenprojects.org";

export const Route = createFileRoute("/news/20-million-women-voters-drive")({
  loader: () => getCampaignContent(),
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const c = loaderData;
    const image = resolveImage(c.hero.image);
    const absImage = image.startsWith("http") ? image : `${SITE}${image}`;
    return {
      meta: [
        { title: c.seo.title || c.hero.title },
        { name: "description", content: c.seo.description || c.listing.excerpt },
        { property: "og:title", content: c.hero.title },
        { property: "og:description", content: c.listing.excerpt },
        { property: "og:image", content: absImage },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `${SITE}/news/${CAMPAIGN_SLUG}` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `${SITE}/news/${CAMPAIGN_SLUG}` }],
    };
  },
  component: WomenVotersDrivePage,
});

const ICONS: Record<ActivityIcon, LucideIcon> = {
  handshake: Handshake,
  users: Users,
  tv: Tv,
  shirt: Shirt,
  smartphone: Smartphone,
  messages: MessagesSquare,
  "shopping-bag": ShoppingBag,
  music: Music,
  "id-card": IdCard,
  megaphone: Megaphone,
  radio: Radio,
  heart: Heart,
  calendar: Calendar,
  "map-pin": MapPin,
};

function WomenVotersDrivePage() {
  const c = Route.useLoaderData();
  return (
    <article>
      {/* HERO */}
      <header className="relative min-h-[88svh] overflow-hidden bg-primary text-white">
        <img
          src={resolveImage(c.hero.image)}
          alt={c.hero.imageAlt}
          className="absolute inset-0 h-full w-full object-cover animate-ken-burns"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/20" />
        <div className="relative z-10 container-pa flex min-h-[88svh] flex-col justify-end pb-16 pt-32">
          <Link to="/news" className="mb-8 inline-flex w-fit items-center gap-2 text-sm text-white/80 hover:text-gold transition-colors">
            <ArrowLeft className="h-4 w-4" /> News & Blog
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-green-pa px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">Featured</span>
            {c.hero.badge && <span className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">{c.hero.badge}</span>}
          </div>
          <h1 className="mt-5 max-w-5xl text-4xl md:text-6xl lg:text-7xl font-display leading-[1] text-balance">
            {c.hero.title}
          </h1>
          {c.hero.intro && <p className="mt-6 max-w-3xl text-lg md:text-xl text-white/85 text-pretty">{c.hero.intro}</p>}
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/75">
            {c.hero.location && <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-gold" /> {c.hero.location}</span>}
            {c.hero.dates && <span className="inline-flex items-center gap-2"><Calendar className="h-4 w-4 text-gold" /> {c.hero.dates}</span>}
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {c.hero.taglines.map((t) => (
              <span key={t} className="rounded-full border border-gold/60 bg-black/30 px-4 py-2 font-display text-lg italic text-gold backdrop-blur">
                {t}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* AS SEEN ON */}
      {c.asSeenOn.length > 0 && (
      <section className="border-b border-border bg-secondary">
        <div className="container-pa flex flex-col gap-4 py-6 md:flex-row md:items-center">
          <div className="shrink-0 text-xs uppercase tracking-[0.25em] text-muted-foreground font-semibold">As seen on</div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {c.asSeenOn.map((o) => (
              <a key={o} href="#media" className="font-display text-lg text-primary hover:text-gold transition-colors">
                {o}
              </a>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* STATS */}
      {c.stats.length > 0 && (
      <section className="bg-primary text-white">
        <div className="container-pa grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-white/10">
          {c.stats.map((s, i) => (
            <div key={i} className="px-4 py-10 text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl font-display text-gold whitespace-nowrap">{s.value}</div>
              <div className="mt-2 text-xs uppercase tracking-[0.2em] text-white/70">{s.label}</div>
            </div>
          ))}
        </div>
      </section>
      )}

      {/* STORY */}
      <section className="py-20 md:py-28">
        <div className="container-pa grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7 campaign-story post-content" dangerouslySetInnerHTML={{ __html: c.storyHtml }} />

          <aside className="lg:col-span-5 space-y-8">
            {c.sideImage.src && (
              <div className="overflow-hidden rounded-3xl">
                <img src={resolveImage(c.sideImage.src)} alt={c.sideImage.alt} className="w-full aspect-[3/2] object-cover" loading="lazy" />
              </div>
            )}
            {c.objectives.length > 0 && (
              <div className="rounded-3xl border border-border bg-card p-8">
                <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Objectives</div>
                <ul className="mt-5 space-y-4">
                  {c.objectives.map((o, i) => (
                    <li key={i} className="flex gap-4">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                        {i + 1}
                      </span>
                      <span className="text-foreground/85">{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {(c.coverage.text || c.coverage.zones.length > 0) && (
              <div className="rounded-3xl bg-secondary p-8">
                <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Coverage</div>
                {c.coverage.text && <p className="mt-3 text-foreground/85">{c.coverage.text}</p>}
                <div className="mt-5 grid grid-cols-2 gap-2">
                  {c.coverage.zones.map((z) => (
                    <div key={z} className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-sm font-medium">
                      <MapPin className="h-4 w-4 shrink-0 text-green-pa" /> {z}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* SPEAKERS */}
      {c.speakers.length > 0 && (
      <section className="bg-secondary py-20 md:py-28">
        <div className="container-pa">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">{c.speakersHeading.kicker}</div>
            <h2 className="mt-4 text-4xl md:text-5xl font-display text-balance">{c.speakersHeading.title}</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {c.speakers.map((s, i) => (
              <figure
                key={i}
                className={`group overflow-hidden rounded-2xl bg-card border border-border ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${i === 4 ? "sm:col-span-2 lg:col-span-2" : ""}`}
              >
                <div className="overflow-hidden">
                  <img
                    src={resolveImage(s.image)}
                    alt={s.name}
                    className="w-full aspect-[3/2] object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <figcaption className="p-6">
                  <div className={`font-display ${i < 2 ? "text-2xl md:text-3xl" : "text-xl"}`}>{s.name}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{s.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* MEDIA */}
      {c.media.length > 0 && (
      <section id="media" className="scroll-mt-24 py-20 md:py-28">
        <div className="container-pa">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">{c.mediaHeading.kicker}</div>
              <h2 className="mt-4 text-4xl md:text-5xl font-display text-balance">{c.mediaHeading.title}</h2>
            </div>
            {c.mediaLink.url && (
            <a
              href={c.mediaLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-primary hover:border-primary transition-colors"
            >
              {c.mediaLink.label || "Read more"} <ExternalLink className="h-4 w-4" />
            </a>
            )}
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {c.media.map((m, i) => (
              <MediaCard key={i} item={m} />
            ))}
          </div>
        </div>
      </section>
      )}

      {/* ACTIVITIES */}
      {c.activities.length > 0 && (
      <section className="bg-primary text-white py-20 md:py-28">
        <div className="container-pa">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">{c.activitiesHeading.kicker}</div>
            <h2 className="mt-4 text-4xl md:text-5xl font-display text-balance">{c.activitiesHeading.title}</h2>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.activities.map(({ icon, title, text }, i) => {
              const Icon = ICONS[icon] ?? Megaphone;
              return (
                <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <Icon className="h-7 w-7 text-gold" />
                  <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                  <p className="mt-1 text-sm text-white/70">{text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      )}

      {/* GALLERY */}
      {c.gallery.length > 0 && <PhotoGallery heading={c.galleryHeading} photos={c.gallery} />}

      {/* IMPACT + CTA */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="container-pa grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">{c.impact.kicker}</div>
            <h2 className="mt-4 text-4xl md:text-5xl font-display text-balance">
              {c.impact.title} {c.impact.highlight && <span className="italic text-primary">{c.impact.highlight}</span>}
            </h2>
            <ul className="mt-8 space-y-4">
              {c.impact.items.map((item, i) => (
                <li key={i} className="flex gap-3 text-lg text-foreground/85">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-green-pa" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-royal p-10 text-white">
            <Megaphone className="h-10 w-10 text-gold" />
            <h3 className="mt-6 text-3xl md:text-4xl font-display text-balance">{c.cta.title}</h3>
            {c.cta.text && <p className="mt-4 text-white/80">{c.cta.text}</p>}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-gold-foreground hover:bg-white transition-colors">
                Join the drive <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="rounded-full border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold hover:bg-white/15">
                Partner with us
              </Link>
              <Link to="/donate" className="rounded-full border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold hover:bg-white/15">
                Donate
              </Link>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}

function MediaCard({ item }: { item: CampaignMedia }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      {item.kind === "youtube" && (
        <div className="relative aspect-video bg-black">
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}`}
            title={`${item.outlet}: ${item.title}`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      )}
      {item.kind === "video" && (
        <div className="aspect-video bg-black">
          <video className="h-full w-full" controls preload="none" poster={resolveImage(item.poster) || undefined} playsInline>
            <source src={item.src} type="video/mp4" />
          </video>
        </div>
      )}
      {item.kind === "audio" && (
        <div className="flex aspect-video flex-col items-center justify-center gap-6 bg-gradient-royal p-8 text-white">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gold/20 ring-1 ring-gold/50">
            <Radio className="h-10 w-10 text-gold" />
          </div>
          <audio className="w-full max-w-md" controls preload="none" src={item.src} />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold">
          {item.kind === "audio" ? <Radio className="h-4 w-4" /> : <PlayCircle className="h-4 w-4" />}
          {item.outlet}
        </div>
        <h3 className="mt-2 text-lg font-semibold leading-snug">{item.title}</h3>
        {item.kind === "audio" && item.link && (
          <a href={item.link} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary link-underline w-fit">
            Read the article <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}

function PhotoGallery({ heading, photos }: { heading: CampaignContent["galleryHeading"]; photos: CampaignContent["gallery"] }) {
  const [open, setOpen] = useState<number | null>(null);
  const total = photos.length;
  const go = (d: number) => setOpen((i) => (i === null ? i : (i + d + total) % total));

  return (
    <section className="py-20 md:py-28">
      <div className="container-pa">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">{heading.kicker}</div>
          <h2 className="mt-4 text-4xl md:text-5xl font-display text-balance">{heading.title}</h2>
        </div>
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-3 grid-flow-dense auto-rows-[9rem] sm:auto-rows-[12rem] lg:auto-rows-[15rem] gap-3 md:gap-5">
          {photos.map((p, i) => (
            <button
              key={i}
              onClick={() => setOpen(i)}
              className={`group overflow-hidden rounded-2xl bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${p.tall ? "row-span-2" : ""} ${i === 0 ? "col-span-2 row-span-2" : ""}`}
              aria-label={`Open photo: ${p.alt}`}
            >
              <img src={resolveImage(p.src)} alt={p.alt} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      {open !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(null)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(null);
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
          tabIndex={-1}
          ref={(el) => el?.focus()}
        >
          <img
            src={resolveImage(photos[open].src)}
            alt={photos[open].alt}
            className="max-h-[85vh] max-w-full rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button aria-label="Close" onClick={() => setOpen(null)} className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20">
            <X className="h-6 w-6" />
          </button>
          <button aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); go(-1); }} className="absolute left-3 rounded-full bg-white/10 p-2 text-white hover:bg-white/20">
            <ChevronLeft className="h-7 w-7" />
          </button>
          <button aria-label="Next photo" onClick={(e) => { e.stopPropagation(); go(1); }} className="absolute right-3 rounded-full bg-white/10 p-2 text-white hover:bg-white/20">
            <ChevronRight className="h-7 w-7" />
          </button>
          <div className="absolute bottom-4 text-sm text-white/70">{open + 1} / {total}</div>
        </div>
      )}
    </section>
  );
}
