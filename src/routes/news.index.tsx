import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, MapPin, PlayCircle } from "lucide-react";
import { AS_SEEN_ON, NEWS_POSTS, WOMEN_VOTERS_MEDIA, WOMEN_VOTERS_PHOTOS } from "@/lib/news";

export const Route = createFileRoute("/news/")({
  head: () => ({
    meta: [
      { title: "News — Pan African Women Projects" },
      { name: "description", content: "Latest news, campaigns and media coverage from Pan African Women Projects." },
    ],
  }),
  component: NewsPage,
});

function NewsPage() {
  const featured = NEWS_POSTS.find((p) => p.featured) ?? NEWS_POSTS[0];
  const rest = NEWS_POSTS.filter((p) => p !== featured);

  return (
    <>
      <section className="pt-40 pb-12 bg-secondary">
        <div className="container-pa">
          <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Newsroom</div>
          <h1 className="mt-4 text-5xl md:text-7xl font-display leading-[1] max-w-4xl text-balance">
            News & <span className="italic text-primary">press coverage.</span>
          </h1>
        </div>
      </section>

      <section className="py-16">
        <div className="container-pa">
          <Link
            to="/news/20-million-women-voters-drive"
            className="group grid overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-shadow hover:shadow-xl lg:grid-cols-2"
          >
            <div className="relative overflow-hidden">
              <img
                src={featured.image}
                alt=""
                className="h-full min-h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-5 top-5 rounded-full bg-green-pa px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
                Featured
              </span>
            </div>
            <div className="flex flex-col justify-center p-8 md:p-12">
              <div className="text-xs uppercase tracking-widest text-gold font-semibold">{featured.category}</div>
              <h2 className="mt-4 text-3xl md:text-4xl font-display text-balance leading-tight">{featured.title}</h2>
              <p className="mt-5 text-lg text-muted-foreground">{featured.excerpt}</p>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {featured.date}</span>
                <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {featured.location}</span>
                <span className="inline-flex items-center gap-1.5"><PlayCircle className="h-4 w-4" /> {WOMEN_VOTERS_MEDIA.length} TV & radio reports</span>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 font-semibold text-primary link-underline w-fit">
                Read the full story <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          <div className="mt-8 flex flex-col gap-3 rounded-2xl bg-secondary px-6 py-5 md:flex-row md:items-center">
            <div className="shrink-0 text-xs uppercase tracking-[0.25em] text-muted-foreground font-semibold">Covered by</div>
            <div className="flex flex-wrap gap-x-6 gap-y-1">
              {AS_SEEN_ON.map((o) => (
                <span key={o} className="font-display text-lg text-primary">{o}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {rest.length > 0 && (
        <section className="pb-24">
          <div className="container-pa grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <article key={p.slug}>
                <img src={p.image} alt="" className="w-full aspect-[4/3] rounded-2xl object-cover" loading="lazy" />
                <div className="mt-5 text-xs uppercase tracking-widest text-gold font-semibold">{p.category} · {p.date}</div>
                <h3 className="mt-2 text-xl font-display leading-snug">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="pb-24">
        <div className="container-pa grid gap-4 grid-cols-2 md:grid-cols-4">
          {[WOMEN_VOTERS_PHOTOS.crowd, WOMEN_VOTERS_PHOTOS.stageAddress, WOMEN_VOTERS_PHOTOS.capsAudience, WOMEN_VOTERS_PHOTOS.pvcBanner].map((src) => (
            <Link key={src} to="/news/20-million-women-voters-drive" className="overflow-hidden rounded-2xl">
              <img src={src} alt="Scenes from the 20 Million Women Voters Drive unveiling" className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105" loading="lazy" />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
