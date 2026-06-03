import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Heart, GraduationCap, Stethoscope, Vote, Building2, Globe } from "lucide-react";
import hero from "@/assets/hero-women.jpg";
import education from "@/assets/education.jpg";
import health from "@/assets/health.jpg";
import empowerment from "@/assets/empowerment.jpg";
import liberia from "@/assets/liberia.jpg";
import { OrgansSection } from "@/components/organs-section";
import { AfricaImpactMap } from "@/components/africa-map";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pan African Women Projects — One People, One Vision, One Goal" },
      { name: "description", content: "A continental movement empowering African women through education, health, advocacy, investment and sustainable development across all 54 African nations." },
      { property: "og:title", content: "Pan African Women Projects" },
      { property: "og:description", content: "Empowering African Women. Transforming Communities." },
      { property: "og:image", content: hero },
    ],
  }),
  component: HomePage,
});

const SLIDES = [
  {
    image: hero,
    eyebrow: "Pan African Women Projects",
    title: "Empowering African Women.\nTransforming Communities.",
    text: "A continental movement of women rewriting Africa's future through education, health, advocacy and sustainable development.",
  },
  {
    image: empowerment,
    eyebrow: "Investment & Enterprise",
    title: "Capital in the hands of\nAfrican women.",
    text: "Cooperatives, microfinance and the Pan African Women Development Bank — financial inclusion at continental scale.",
  },
  {
    image: education,
    eyebrow: "Education Foundation",
    title: "Every African child\ndeserves a classroom.",
    text: "Building schools, funding scholarships and championing free, compulsory primary education in every nation.",
  },
];

function HomePage() {
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 6500);
    return () => clearInterval(t);
  }, []);

  const current = SLIDES[slide];

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[100svh] overflow-hidden bg-primary">
        {SLIDES.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === slide ? "opacity-100" : "opacity-0"}`}
          >
            <img
              src={s.image}
              alt=""
              className={`absolute inset-0 h-full w-full object-cover ${i === slide ? "animate-ken-burns" : ""}`}
              fetchPriority={i === 0 ? "high" : "auto"}
              width={1920}
              height={1080}
            />
            <div className="absolute inset-0 bg-gradient-hero" />
            <div className="absolute inset-0 bg-primary/30 mix-blend-multiply" />
          </div>
        ))}

        <div className="relative z-10 container-pa flex min-h-[100svh] flex-col justify-end pb-24 pt-32">
          <div key={slide} className="reveal max-w-4xl text-white">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 backdrop-blur px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              {current.eyebrow}
            </div>
            <h1 className="mt-6 text-5xl md:text-7xl lg:text-8xl font-display leading-[0.95] text-balance whitespace-pre-line">
              {current.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg md:text-xl text-white/85 text-pretty">{current.text}</p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link to="/about" className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-gold-foreground hover:bg-white transition-colors">
                Discover Our Mission
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/projects" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 backdrop-blur px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/15">
                View Current Projects
              </Link>
            </div>
          </div>

          {/* Slide indicators */}
          <div className="mt-14 flex items-center justify-between text-white">
            <div className="flex gap-2">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlide(i)}
                  aria-label={`Slide ${i + 1}`}
                  className={`h-0.5 transition-all ${i === slide ? "w-16 bg-gold" : "w-8 bg-white/30"}`}
                />
              ))}
            </div>
            <div className="hidden md:flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/60">
              <span>{String(slide + 1).padStart(2, "0")}</span>
              <span>/</span>
              <span>{String(SLIDES.length).padStart(2, "0")}</span>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT BAR */}
      <section className="border-y border-border bg-secondary">
        <div className="container-pa grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
          {[
            { v: "54", l: "African Nations" },
            { v: "7", l: "Operating Organs" },
            { v: "6", l: "Regional Headquarters" },
            { v: "1", l: "Continental Vision" },
          ].map((s) => (
            <div key={s.l} className="px-6 py-10 text-center">
              <div className="text-5xl md:text-6xl font-display text-primary">{s.v}</div>
              <div className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="py-24 md:py-32">
        <div className="container-pa grid gap-16 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5">
            <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Who We Are</div>
            <h2 className="mt-4 text-4xl md:text-5xl font-display leading-tight text-balance">
              A continental movement, <span className="italic">born of African women</span>, building a better Africa.
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-6 text-lg text-foreground/85 leading-relaxed">
            <p>
              Pan African Women Projects is a <strong>non-profit, non-governmental, non-religious and non-political</strong> organization of African women across the continent and in the Diaspora — together with friends of Africa.
            </p>
            <p>
              PAWP was born from a deep study of the dehumanizing plights faced by African women, particularly in rural communities — the untapped potential, the traditional and economic handicaps, and the inattention of governments to women, children and persons with disability.
            </p>
            <p className="text-2xl font-display text-primary italic">
              "We work to alleviate poverty in Africa through the efforts and contributions of women — using developmental projects."
            </p>
          </div>
        </div>
      </section>

      {/* AFRICA MAP */}
      <section className="bg-primary text-white py-24 md:py-32 overflow-hidden relative">
        <div className="container-pa grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-4">
            <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Africa Impact Map</div>
            <h2 className="mt-4 text-4xl md:text-5xl font-display leading-tight text-balance">
              From Cape to Cairo. <br />
              <span className="italic text-gold">One continent.</span>
            </h2>
            <p className="mt-6 text-white/75 leading-relaxed">
              Our projects, ambassadors and observation missions light up across all 54 African nations as the movement grows. Hover any country to explore.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              {[
                { v: "6", l: "Regions" },
                { v: "12+", l: "Active States" },
                { v: "54", l: "Goal" },
              ].map((s) => (
                <div key={s.l} className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="text-3xl font-display text-gold">{s.v}</div>
                  <div className="mt-1 text-[10px] uppercase tracking-widest text-white/60">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-8">
            <AfricaImpactMap />
          </div>
        </div>
      </section>

      <OrgansSection />

      {/* FLAGSHIP PROJECT */}
      <section className="bg-secondary py-24 md:py-32">
        <div className="container-pa grid gap-12 lg:grid-cols-2 items-center">
          <div className="relative overflow-hidden rounded-3xl group">
            <img src={liberia} alt="Liberia maternity center construction" className="w-full h-[520px] object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" width={1600} height={1024} />
            <div className="absolute top-6 left-6 inline-flex items-center gap-2 rounded-full bg-gold px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-foreground">
              <span className="h-2 w-2 rounded-full bg-red-pa animate-pulse" />
              Flagship · In Progress
            </div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Current Project</div>
            <h2 className="mt-4 text-4xl md:text-5xl font-display leading-tight text-balance">
              Construction of a Maternity Centre in <span className="italic text-primary">Liberia</span>.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Flagged off in 2024 and ongoing — a community-led maternity facility designed to reduce maternal and infant mortality in West Africa, run in partnership with local women's networks.
            </p>
            <div className="mt-8 space-y-4">
              {[
                { l: "Project Progress", v: 65 },
                { l: "Funding Raised", v: 48 },
                { l: "Community Engagement", v: 92 },
              ].map((m) => (
                <div key={m.l}>
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{m.l}</span>
                    <span className="text-muted-foreground">{m.v}%</span>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-border overflow-hidden">
                    <div className="h-full bg-gradient-gold" style={{ width: `${m.v}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <Link to="/projects" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-primary link-underline">
              View project updates <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FOCUS AREAS */}
      <section className="py-24 md:py-32">
        <div className="container-pa">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
            <div className="max-w-2xl">
              <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Focus Areas</div>
              <h2 className="mt-4 text-4xl md:text-5xl font-display text-balance">Where the work happens.</h2>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { i: GraduationCap, title: "Education", text: "Schools, scholarships and adult literacy for rural women.", img: education },
              { i: Stethoscope, title: "Health", text: "Maternity centers, outreach and preventive campaigns.", img: health },
              { i: Heart, title: "Empowerment", text: "Cooperatives, enterprise funding and skills acquisition.", img: empowerment },
              { i: Vote, title: "Advocacy", text: "Anti-FGM, anti-trafficking and women's representation.", img: hero },
              { i: Building2, title: "Model Homes", text: "Orphanages, elder care and rehabilitation centers.", img: liberia },
              { i: Globe, title: "Continental Reach", text: "Six regional offices spanning every corner of Africa.", img: empowerment },
            ].map(({ i: Icon, title, text, img }) => (
              <article key={title} className="group relative overflow-hidden rounded-2xl bg-card border border-border">
                <div className="relative h-56 overflow-hidden">
                  <img src={img} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <Icon className="absolute top-4 right-4 h-8 w-8 text-white/90" />
                  <h3 className="absolute bottom-4 left-5 text-2xl font-display text-white">{title}</h3>
                </div>
                <p className="p-6 text-sm text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-royal text-white py-24 md:py-32">
        <div className="container-pa relative z-10 text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-display text-balance">
            Stand with the women <span className="italic text-gold">building Africa.</span>
          </h2>
          <p className="mt-6 text-lg text-white/80">
            Join a continental movement of partners, ambassadors and volunteers transforming lives across all 54 nations.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="rounded-full bg-gold px-8 py-4 font-semibold text-gold-foreground hover:bg-white transition-colors">
              Donate Now
            </Link>
            <Link to="/contact" className="rounded-full border border-white/30 bg-white/5 backdrop-blur px-8 py-4 font-semibold hover:bg-white/15">
              Partner With Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
