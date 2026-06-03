import { createFileRoute } from "@tanstack/react-router";
import liberia from "@/assets/liberia.jpg";
import health from "@/assets/health.jpg";
import mat1 from "@/assets/Maternity Center.jpeg";
import mat2 from "@/assets/Maternity Center1.jpeg";
import mat3 from "@/assets/maternity Center2.jpeg";
import mat4 from "@/assets/maternity Center3.jpeg";
import mat5 from "@/assets/Maternity Center4.jpeg";
import mat6 from "@/assets/Maternity Center5.jpeg";
import { MapPin, Calendar, Users } from "lucide-react";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Current Projects — PAWP" },
      { name: "description", content: "Active humanitarian and development projects led by Pan African Women Projects, including the Liberia maternity centre." },
      { property: "og:title", content: "Current Projects — PAWP" },
      { property: "og:image", content: liberia },
    ],
  }),
  component: ProjectsPage,
});

const TIMELINE = [
  { date: "Q2 2024", title: "Flag-off Ceremony", text: "Project formally launched in partnership with Liberian community leaders." },
  { date: "Q3 2024", title: "Site Preparation", text: "Land cleared, foundations laid, local labor cooperative established." },
  { date: "Q4 2024", title: "Structural Build", text: "Main maternity ward walls and roof completed." },
  { date: "2025", title: "Equipment & Training", text: "Medical equipment procurement and midwife training program launched." },
  { date: "2026", title: "Opening", text: "Full operational handover to community health network." },
];

function ProjectsPage() {
  return (
    <>
      <section className="relative pt-40 pb-24 bg-primary text-white overflow-hidden">
        <img src={liberia} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/60 to-primary" />
        <div className="container-pa relative">
          <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Current Projects</div>
          <h1 className="mt-4 text-5xl md:text-7xl font-display leading-[1] max-w-4xl text-balance">Building Africa, <span className="italic text-gold">one community</span> at a time.</h1>
        </div>
      </section>

      {/* Flagship */}
      <section className="py-24">
        <div className="container-pa">
          <div className="relative overflow-hidden rounded-3xl">
            <img src={mat3} alt="Liberia maternity centre" className="w-full h-[60vh] object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-10 text-white">
              <div className="inline-flex items-center gap-2 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-gold-foreground uppercase tracking-wider">Flagship · Ongoing</div>
              <h2 className="mt-4 text-4xl md:text-6xl font-display max-w-3xl text-balance">Construction of a Maternity Centre in Liberia.</h2>
              <div className="mt-4 flex flex-wrap gap-6 text-sm text-white/85">
                <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-gold" /> Monrovia Region, Liberia</span>
                <span className="inline-flex items-center gap-2"><Calendar className="h-4 w-4 text-gold" /> Flagged off 2024 — Present</span>
                <span className="inline-flex items-center gap-2"><Users className="h-4 w-4 text-gold" /> 12,000 women & children to benefit</span>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="mt-20 grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Progress Timeline</div>
              <h3 className="mt-4 text-3xl font-display">From flag-off to first delivery.</h3>
            </div>
            <ol className="lg:col-span-8 relative border-l-2 border-gold/40 pl-8 space-y-10">
              {TIMELINE.map((t, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[37px] h-4 w-4 rounded-full bg-gold ring-4 ring-background" />
                  <div className="text-xs uppercase tracking-widest text-gold font-semibold">{t.date}</div>
                  <div className="mt-1 text-xl font-display">{t.title}</div>
                  <p className="mt-2 text-muted-foreground">{t.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 bg-secondary">
        <div className="container-pa">
          <h2 className="text-3xl font-display mb-8">Project gallery</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {[mat1, mat2, mat3, mat4, mat5, mat6].map((img, i) => (
              <div key={i} className="overflow-hidden rounded-2xl">
                <img src={img} alt={`Liberia Maternity Center ${i + 1}`} className="aspect-[4/3] w-full object-cover hover:scale-105 transition-transform duration-700" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
