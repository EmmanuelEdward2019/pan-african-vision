import { createFileRoute } from "@tanstack/react-router";
import democracy from "@/assets/democracy.jpg";
import africaMap from "@/assets/Pan African.png";
import aw2009 from "@/assets/Pan African Women Conference 2009.jpeg";
import { FileText, ShieldCheck, Vote } from "lucide-react";

export const Route = createFileRoute("/observation")({
  head: () => ({
    meta: [
      { title: "Observation Mission — Election Monitoring | PAWP" },
      { name: "description", content: "PAWP's continental election observation missions safeguarding free, fair and credible elections across Africa." },
      { property: "og:image", content: democracy },
    ],
  }),
  component: ObservationPage,
});

function ObservationPage() {
  return (
    <>
      <section className="relative pt-40 pb-24 text-white overflow-hidden">
        <img src={democracy} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/70 to-primary" />
        <div className="container-pa relative">
          <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Observation Mission</div>
          <h1 className="mt-4 text-5xl md:text-7xl font-display leading-[1] max-w-4xl text-balance">
            Safeguarding democracy across <span className="italic text-gold">Africa.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/85">
            Independent election observation, advocacy and reporting — driven by women, for credible, peaceful and inclusive African elections.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container-pa grid gap-10 md:grid-cols-3">
          {[
            { i: Vote, t: "Election Monitoring", d: "Deploying observer missions to monitor polling, counting and tabulation." },
            { i: ShieldCheck, t: "Advocacy Outcomes", d: "Engaging electoral commissions, governments and continental bodies." },
            { i: FileText, t: "Mission Reports", d: "Independent, evidence-based reporting on electoral processes." },
          ].map(({ i: Icon, t, d }) => (
            <div key={t} className="rounded-2xl border border-border bg-card p-8">
              <Icon className="h-8 w-8 text-gold" />
              <h3 className="mt-4 text-xl font-display">{t}</h3>
              <p className="mt-3 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-secondary">
        <div className="container-pa grid gap-12 lg:grid-cols-2 items-center">
          <div className="rounded-2xl overflow-hidden shadow-lg border border-border">
            <img src={aw2009} alt="Pan African Women Conference 2009" className="w-full h-auto object-cover" loading="lazy" />
          </div>
          <div className="lg:pl-8">
            <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold mb-2">Foundation of Observation</div>
            <h2 className="text-3xl font-display text-primary">Pan African Women Conference 2009</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              The 2009 conference strengthened PAWP's continental presence and laid the foundation for subsequent advocacy on electoral participation, peace mediation, and economic empowerment. It produced a robust network of women leaders who became foundational partners in PAWP's continental election observation and democracy programmes.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-primary text-white py-24">
        <div className="container-pa grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-4">
            <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Countries Covered</div>
            <h2 className="mt-4 text-4xl font-display">Where our observers stand watch.</h2>
            <p className="mt-6 text-white/75">PAWP's observation footprint is expanding across the continent — green markers denote active or completed observation missions.</p>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-12">
            <img src={africaMap} alt="Africa Flags Map" className="w-full h-auto rounded-2xl shadow-2xl border border-white/10" />
          </div>
        </div>
      </section>
    </>
  );
}
