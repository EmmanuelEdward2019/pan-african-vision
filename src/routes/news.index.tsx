import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, Calendar, MapPin, PlayCircle } from "lucide-react";
import { getPublishedPosts } from "@/lib/api/blog.functions";
import { getCampaignContent } from "@/lib/api/campaign.functions";
import { resolveImage } from "@/lib/campaign-content";
import fallbackImage from "@/assets/empowerment.jpg";
import fallbackOg from "@/assets/20m-women-01.jpeg";

const SITE = "https://www.panafricanwomenprojects.org";
const TITLE = "News & Blog — Pan African Women Projects";
const DESCRIPTION =
  "Latest news, campaigns, stories and media coverage from Pan African Women Projects — on women's leadership, democracy, education and development across Africa.";

export const Route = createFileRoute("/news/")({
  loader: async () => {
    const [posts, campaign] = await Promise.all([getPublishedPosts(), getCampaignContent()]);
    return { posts, campaign };
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE}/news` },
      { property: "og:image", content: `${SITE}${fallbackOg}` },
    ],
    links: [{ rel: "canonical", href: `${SITE}/news` }],
  }),
  component: NewsPage,
});

type StoryCard = { key: string; slug: string; img: string; imgAlt: string; cat: string; date: string; title: string; excerpt: string };

function NewsPage() {
  const { posts, campaign } = Route.useLoaderData();
  const featured = campaign.listing;

  const stories: StoryCard[] = useMemo(
    () => [
      ...posts.map((p) => ({
        key: p.id,
        slug: p.slug,
        img: p.featuredImage || fallbackImage,
        imgAlt: p.featuredImageAlt,
        cat: p.category || "News",
        date: new Date(p.publishedAt ?? p.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Africa/Lagos" }),
        title: p.title,
        excerpt: p.excerpt || p.metaDescription,
      })),
    ],
    [posts],
  );
  const categories = useMemo(() => [...new Set(stories.map((s) => s.cat))].sort(), [stories]);
  const [category, setCategory] = useState("All");
  const shown = category === "All" ? stories : stories.filter((s) => s.cat === category);

  return (
    <>
      <section className="pt-40 pb-12 bg-secondary">
        <div className="container-pa">
          <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">News & Blog</div>
          <h1 className="mt-4 text-5xl md:text-7xl font-display leading-[1] max-w-4xl text-balance">
            News, stories & <span className="italic text-primary">press coverage.</span>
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
                src={resolveImage(featured.image)}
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
                {featured.date && <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {featured.date}</span>}
                {featured.location && <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {featured.location}</span>}
                {campaign.media.length > 0 && <span className="inline-flex items-center gap-1.5"><PlayCircle className="h-4 w-4" /> {campaign.media.length} TV & radio reports</span>}
              </div>
              <span className="mt-8 inline-flex items-center gap-2 font-semibold text-primary link-underline w-fit">
                Read the full story <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          {campaign.asSeenOn.length > 0 && (
          <div className="mt-8 flex flex-col gap-3 rounded-2xl bg-secondary px-6 py-5 md:flex-row md:items-center">
            <div className="shrink-0 text-xs uppercase tracking-[0.25em] text-muted-foreground font-semibold">Covered by</div>
            <div className="flex flex-wrap gap-x-6 gap-y-1">
              {campaign.asSeenOn.map((o) => (
                <span key={o} className="font-display text-lg text-primary">{o}</span>
              ))}
            </div>
          </div>
          )}
        </div>
      </section>

      <section className="pb-24">
        <div className="container-pa">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-10">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Latest</div>
              <h2 className="mt-3 text-4xl md:text-5xl font-display text-primary">Stories & updates</h2>
            </div>
            {categories.length > 1 && (
              <div className="flex flex-wrap gap-2">
                {["All", ...categories].map((c) => (
                  <button
                    key={c}
                    onClick={() => setCategory(c)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${category === c ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground hover:bg-primary/10"}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
          </div>

          {shown.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-border bg-secondary/40 px-6 py-14 text-center">
              <p className="font-display text-2xl text-primary">New stories are on the way</p>
              <p className="mt-2 text-muted-foreground">Updates from our projects, events and observation missions will appear here.</p>
            </div>
          ) : (
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {shown.map((p) => (
                <article key={p.key} className="group">
                  <Link to="/news/$slug" params={{ slug: p.slug }} className="block">
                    <div className="overflow-hidden rounded-2xl">
                      <img src={p.img} alt={p.imgAlt} className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                    </div>
                    <div className="mt-5 text-xs uppercase tracking-widest text-gold font-semibold">{p.cat} · {p.date}</div>
                    <h3 className="mt-2 text-xl font-display leading-snug group-hover:text-primary transition-colors">{p.title}</h3>
                    {p.excerpt && <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{p.excerpt}</p>}
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="pb-24">
        <div className="container-pa grid gap-4 grid-cols-2 md:grid-cols-4">
          {campaign.gallery.filter((g) => g.src !== featured.image).slice(0, 4).map((g) => (
            <Link key={g.src} to="/news/20-million-women-voters-drive" className="overflow-hidden rounded-2xl">
              <img src={resolveImage(g.src)} alt={g.alt} className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105" loading="lazy" />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
