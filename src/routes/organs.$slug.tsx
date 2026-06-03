import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import { ORGANS, ORGAN_COLOR, type Organ } from "@/lib/organs";

export const Route = createFileRoute("/organs/$slug")({
  loader: ({ params }) => {
    const organ = ORGANS.find((o) => o.slug === params.slug);
    if (!organ) throw notFound();
    return organ;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.name ?? "Organ"} — PAWP` },
      { name: "description", content: loaderData?.tagline ?? "" },
    ],
  }),
  notFoundComponent: () => (
    <div className="container-pa py-40 text-center">
      <h1 className="text-4xl font-display">Organ not found</h1>
      <Link to="/about" className="mt-6 inline-block text-primary underline">Back to About</Link>
    </div>
  ),
  component: OrganDetail,
});

function OrganDetail() {
  const organ = Route.useLoaderData() as Organ;
  const color = ORGAN_COLOR[organ.color];
  return (
    <>
      <section className="relative pt-40 pb-24 overflow-hidden text-white" style={{ background: `linear-gradient(135deg, var(--primary) 0%, ${color} 140%)` }}>
        <div className="container-pa">
          <Link to="/about" hash="organs" className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-gold mb-8">
            <ArrowLeft className="h-4 w-4" /> All Organs
          </Link>
          <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Organ {organ.number}</div>
          <h1 className="mt-4 text-5xl md:text-7xl font-display leading-[1] max-w-4xl text-balance">{organ.name}</h1>
          <p className="mt-6 max-w-2xl text-xl text-white/85 italic">{organ.tagline}</p>
        </div>
      </section>

      <section className="py-24">
        <div className="container-pa grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Functions</div>
            <h2 className="mt-4 text-3xl font-display text-balance">The work this organ leads.</h2>
          </div>
          <ul className="lg:col-span-8 space-y-4">
            {organ.functions.map((f: string) => (
              <li key={f} className="flex gap-4 rounded-2xl border border-border bg-card p-6">
                <span className="h-10 w-10 shrink-0 rounded-full flex items-center justify-center" style={{ background: color }}>
                  <Check className="h-5 w-5 text-white" />
                </span>
                <p className="text-lg leading-snug pt-1.5">{f}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-secondary py-20">
        <div className="container-pa">
          <h2 className="text-2xl font-display mb-8">Explore other organs</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {ORGANS.filter((o) => o.slug !== organ.slug).slice(0, 3).map((o) => (
              <Link key={o.slug} to="/organs/$slug" params={{ slug: o.slug }} className="rounded-2xl border border-border bg-card p-6 hover:-translate-y-1 transition-all">
                <div className="text-xs text-muted-foreground">Organ {o.number}</div>
                <div className="mt-2 font-display text-lg">{o.name}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
