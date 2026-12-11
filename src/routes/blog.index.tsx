import { createFileRoute, Link } from "@tanstack/react-router";
import empowerment from "@/assets/empowerment.jpg";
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
  slug: string;
};

function CardLink({ card, className, children }: { card: Card; className?: string; children: React.ReactNode }) {
  return <Link to="/blog/$slug" params={{ slug: card.slug }} className={className}>{children}</Link>;
}

function BlogPage() {
  const posts = Route.useLoaderData();
  const cards: Card[] = posts.map((p) => ({
    key: p.id,
    img: p.featuredImage || empowerment,
    imgAlt: p.featuredImageAlt,
    cat: p.category || "News",
    date: new Date(p.publishedAt ?? p.createdAt).toLocaleDateString("en-GB", { month: "short", year: "numeric" }),
    title: p.title,
    excerpt: p.excerpt || p.metaDescription,
    slug: p.slug,
  }));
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

      {!feature && (
        <section className="py-24">
          <div className="container-pa">
            <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl md:text-4xl font-display text-primary">New stories are on the way</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              We're preparing updates from our projects, events and observation missions across Africa. Please check back soon.
            </p>
            <Link to="/news" className="mt-8 inline-block rounded-full bg-primary px-8 py-3.5 font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
              Read our latest news
            </Link>
            </div>
          </div>
        </section>
      )}

      {feature && (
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
              <span className="mt-6 inline-block text-primary font-semibold link-underline">Read story →</span>
            </div>
          </CardLink>
        </div>
      </section>
      )}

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
