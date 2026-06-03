import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import democracy from "@/assets/democracy.jpg";
import pvc from "@/assets/pvc.jpg.asset.json";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Current Events — The Voice of Democracy | PAWP" },
      { name: "description", content: "Join 'The Voice of Democracy' — PAWP's flagship civic engagement event championing women's voices in African democracy." },
      { property: "og:image", content: democracy },
    ],
  }),
  component: EventsPage,
});

function useCountdown(target: Date) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, target.getTime() - now.getTime());
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff / 3600000) % 24),
    m: Math.floor((diff / 60000) % 60),
    s: Math.floor((diff / 1000) % 60),
  };
}

function EventsPage() {
  const target = new Date("2026-09-15T09:00:00Z");
  const c = useCountdown(target);
  return (
    <>
      <section className="relative pt-40 pb-32 text-white overflow-hidden">
        <img src={democracy} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/60 to-primary" />
        <div className="container-pa relative">
          <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Featured Event</div>
          <h1 className="mt-4 text-5xl md:text-8xl font-display leading-[0.95] max-w-5xl text-balance">
            The Voice of <span className="italic text-gold">Democracy.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-xl text-white/85">
            A continental gathering on women's leadership, electoral integrity and civic empowerment across Africa.
          </p>
          <div className="mt-12 grid grid-cols-4 gap-3 max-w-xl">
            {[
              { v: c.d, l: "Days" },
              { v: c.h, l: "Hours" },
              { v: c.m, l: "Min" },
              { v: c.s, l: "Sec" },
            ].map((x) => (
              <div key={x.l} className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur p-4 text-center">
                <div className="text-3xl md:text-5xl font-display text-gold tabular-nums">{String(x.v).padStart(2, "0")}</div>
                <div className="mt-1 text-[10px] uppercase tracking-widest text-white/70">{x.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About event */}
      <section className="py-24">
        <div className="container-pa grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <img src={pvc.url} alt="PVC awareness poster" className="rounded-2xl border border-border w-full" loading="lazy" />
          </div>
          <div className="lg:col-span-7">
            <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">About the Event</div>
            <h2 className="mt-4 text-4xl font-display text-balance">Your voice. Your vote. Your right.</h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Building on PAWP's electoral awareness work — including civic voter campaigns and PVC mobilization — The Voice of Democracy convenes women leaders, election observers, civil society and partner institutions around a single shared agenda: free, fair and inclusive democracy across Africa.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "Continental dialogue on women's electoral participation",
                "Training for election observers and civic monitors",
                "Launch of regional civic engagement programs",
                "Networking with policymakers and continental institutions",
              ].map((s) => (
                <li key={s} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />{s}</li>
              ))}
            </ul>
            <button className="mt-10 rounded-full bg-primary px-8 py-3.5 font-semibold text-primary-foreground hover:bg-gold hover:text-gold-foreground transition-colors">
              Register Interest
            </button>
          </div>
        </div>
      </section>

      {/* Speakers placeholder */}
      <section className="bg-secondary py-20">
        <div className="container-pa">
          <h2 className="text-3xl font-display mb-8">Featured speakers</h2>
          <div className="grid gap-6 md:grid-cols-4">
            {["Dr. Eno Ben Udensi", "Mrs Sibongile Dumo", "Ms Nadine Bombile", "Dr Amal Al Hassan"].map((n) => (
              <div key={n} className="rounded-2xl bg-card border border-border p-6">
                <div className="aspect-square rounded-xl bg-gradient-royal mb-4" />
                <div className="font-display text-lg">{n}</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">PAWP Leadership</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
