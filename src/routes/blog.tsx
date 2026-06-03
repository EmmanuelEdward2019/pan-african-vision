import { createFileRoute, Link } from "@tanstack/react-router";
import education from "@/assets/education.jpg";
import health from "@/assets/health.jpg";
import empowerment from "@/assets/empowerment.jpg";
import democracy from "@/assets/democracy.jpg";
import liberia from "@/assets/liberia.jpg";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Insights & Stories — PAWP Blog" },
      { name: "description", content: "Editorial perspectives on women's empowerment, education, healthcare, democracy and development across Africa." },
    ],
  }),
  component: BlogPage,
});

const POSTS = [
  { img: liberia, cat: "Health", date: "May 2026", title: "Inside the build: Liberia's community maternity centre", excerpt: "How a women-led cooperative is shaping West Africa's next model of community health." },
  { img: education, cat: "Education", date: "Apr 2026", title: "The classroom revolution rural Africa actually needs", excerpt: "Why scholarships alone are not enough — and what local school-building is teaching us." },
  { img: empowerment, cat: "Empowerment", date: "Mar 2026", title: "Cooperatives over charity: capital in women's hands", excerpt: "A new generation of African women entrepreneurs is rewriting the rules of development." },
  { img: democracy, cat: "Democracy", date: "Feb 2026", title: "Why women observers change election outcomes", excerpt: "Lessons from PAWP's most recent observation missions across the continent." },
  { img: health, cat: "Maternal Health", date: "Jan 2026", title: "Ending preventable maternal mortality in rural Africa", excerpt: "The data, the dignity and the design of a continental response." },
  { img: empowerment, cat: "Advocacy", date: "Dec 2025", title: "Anti-FGM: a continental coalition emerges", excerpt: "How community leaders are joining forces across borders to end the practice." },
];

function BlogPage() {
  const [feature, ...rest] = POSTS;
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
          <Link to="/blog" className="group block grid gap-10 lg:grid-cols-2 items-center">
            <div className="overflow-hidden rounded-3xl">
              <img src={feature.img} alt="" className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-gold font-semibold">{feature.cat} · {feature.date}</div>
              <h2 className="mt-4 text-3xl md:text-5xl font-display text-balance leading-tight">{feature.title}</h2>
              <p className="mt-6 text-lg text-muted-foreground">{feature.excerpt}</p>
              <span className="mt-6 inline-block text-primary font-semibold link-underline">Read story →</span>
            </div>
          </Link>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-pa grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <article key={p.title} className="group">
              <div className="overflow-hidden rounded-2xl">
                <img src={p.img} alt="" className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
              <div className="mt-5 text-xs uppercase tracking-widest text-gold font-semibold">{p.cat} · {p.date}</div>
              <h3 className="mt-2 text-xl font-display leading-snug">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
