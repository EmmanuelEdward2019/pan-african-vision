import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { ORGANS, ORGAN_COLOR } from "@/lib/organs";

export function OrgansSection() {
  return (
    <section id="organs" className="py-24 md:py-32 bg-background">
      <div className="container-pa">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Our Seven Organs</div>
          <h2 className="mt-4 text-4xl md:text-6xl font-display text-balance">
            One movement. <span className="italic text-primary">Seven pillars</span> of African transformation.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
            PAWP functions through seven cardinal organs — each addressing a defining challenge facing African women, children and communities.
          </p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ORGANS.map((organ, i) => (
            <Link
              key={organ.slug}
              to="/organs/$slug"
              params={{ slug: organ.slug }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:shadow-2xl"
              style={i === 0 ? { gridColumn: "span 1" } : {}}
            >
              <div
                className="absolute inset-x-0 top-0 h-1 transition-all group-hover:h-2"
                style={{ background: ORGAN_COLOR[organ.color] }}
              />
              <div className="flex items-start justify-between">
                <span className="text-5xl font-display font-light text-muted-foreground/40">{organ.number}</span>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all group-hover:rotate-45 group-hover:text-primary" />
              </div>
              <h3 className="mt-6 text-xl font-display leading-tight text-balance">{organ.name}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{organ.tagline}</p>
              <ul className="mt-5 space-y-1.5">
                {organ.functions.slice(0, 3).map((f) => (
                  <li key={f} className="flex gap-2 text-sm text-foreground/80">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full" style={{ background: ORGAN_COLOR[organ.color] }} />
                    {f}
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
