import { createFileRoute, Link } from "@tanstack/react-router";
import education from "@/assets/education.jpg";
import health from "@/assets/health.jpg";
import empowerment from "@/assets/empowerment.jpg";
import democracy from "@/assets/democracy.jpg";
import liberia from "@/assets/liberia.jpg";
import { getPublishedPosts } from "@/lib/api/blog.functions";

const SITE = "https://www.panafricanwomenprojects.org";
const DESCRIPTION =
  "Editorial perspectives on women's empowerment, education, healthcare, democracy and development across Africa.";

export const Route = createFileRoute("/blog/")({
  loader: () => getPublishedPosts(),
  head: () => ({
    meta: [
      { title: "Insights & Stories — PAWP Blog" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Insights & Stories — PAWP Blog" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE}/blog` },
    ],
    links: [{ rel: "canonical", href: `${SITE}/blog` }],
  }),
  component: BlogPage,
});

type Card = {
  key: string;
  img: string;
  imgAlt: string;
  cat: string;
  date: string;
  title: string;
  excerpt: string;
  slug?: string;
};

// Earlier editorial highlights (no full article pages).
const LEGACY_POSTS: Card[] = [
  { key: "l1", img: liberia, imgAlt: "", cat: "Health", date: "May 2026", title: "Inside the build: Liberia's community maternity centre", excerpt: "How a women-led cooperative is shaping West Africa's next model of community health." },
  { key: "l2", img: education, imgAlt: "", cat: "Education", date: "Apr 2026", title: "The classroom revolution rural Africa actually needs", excerpt: "Why scholarships alone are not enough — and what local school-building is teaching us." },
  { key: "l3", img: empowerment, imgAlt: "", cat: "Empowerment", date: "Mar 2026", title: "Cooperatives over charity: capital in women's hands", excerpt: "A new generation of African women entrepreneurs is rewriting the rules of development." },
  { key: "l4", img: democracy, imgAlt: "", cat: "Democracy", date: "Feb 2026", title: "Why women observers change election outcomes", excerpt: "Lessons from PAWP's most recent observation missions across the continent." },
  { key: "l5", img: health, imgAlt: "", cat: "Maternal Health", date: "Jan 2026", title: "Ending preventable maternal mortality in rural Africa", excerpt: "The data, the dignity and the design of a continental response." },
  { key: "l6", img: empowerment, imgAlt: "", cat: "Advocacy", date: "Dec 2025", title: "Anti-FGM: a continental coalition emerges", excerpt: "How community leaders are joining forces across borders to end the practice." },
];

function CardLink({ card, className, children }: { card: Card; className?: string; children: React.ReactNode }) {
  return card.slug ? (
    <Link to="/blog/$slug" params={{ slug: card.slug }} className={className}>{children}</Link>
  ) : (
    <div className={className}>{children}</div>
  );
}

function BlogPage() {
  const posts = Route.useLoaderData();
  const cards: Card[] = [
    ...posts.map((p) => ({
      key: p.id,
      img: p.featuredImage || empowerment,
      imgAlt: p.featuredImageAlt,
      cat: p.category || "News",
      date: new Date(p.publishedAt ?? p.createdAt).toLocaleDateString("en-GB", { month: "short", year: "numeric" }),
      title: p.title,
      excerpt: p.excerpt || p.metaDescription,
      slug: p.slug,
    })),
    ...LEGACY_POSTS,
  ];
  const [feature, ...rest] = cards;

  return (
    <>
      <section className="pt-40 pb-12 bg-secondary">
        <div className="container-pa">
          <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Insights</div>
          <h1 className="mt-4 text-5xl md:text-7xl font-display leading-[1] max-w-4xl text-balance">
            Stories from across <span className="italic text-primary">the continent.</span>
          </h1>
        </div>
      </section>

      <section className="py-16">
        <div className="container-pa">
          <CardLink card={feature} className="group block grid gap-10 lg:grid-cols-2 items-center">
            <div className="overflow-hidden rounded-3xl">
              <img src={feature.img} alt={feature.imgAlt} className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-gold font-semibold">{feature.cat} · {feature.date}</div>
              <h2 className="mt-4 text-3xl md:text-5xl font-display text-balance leading-tight">{feature.title}</h2>
              <p className="mt-6 text-lg text-muted-foreground">{feature.excerpt}</p>
              {feature.slug && <span className="mt-6 inline-block text-primary font-semibold link-underline">Read story →</span>}
            </div>
          </CardLink>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-pa grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <article key={p.key} className="group">
              <CardLink card={p} className="block">
                <div className="overflow-hidden rounded-2xl">
                  <img src={p.img} alt={p.imgAlt} className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="mt-5 text-xs uppercase tracking-widest text-gold font-semibold">{p.cat} · {p.date}</div>
                <h3 className="mt-2 text-xl font-display leading-snug group-hover:text-primary transition-colors">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
              </CardLink>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
