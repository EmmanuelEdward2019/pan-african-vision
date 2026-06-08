import { createFileRoute } from "@tanstack/react-router";
import democracy from "@/assets/democracy.jpg";
import africaMap from "@/assets/Pan African.png";
import { FileText, ShieldCheck, Vote, Download, PlayCircle } from "lucide-react";

import rep1 from "@/assets/REPORT PAWP 001_081831.pdf";
import rep2 from "@/assets/SIERRA LEONE 2023 REPORT 1.pdf";

import acc1 from "@/assets/MALAWI 2019 ACCREDITATI9N LETTER.pdf";
import acc2 from "@/assets/Gambia Accreditation Letter(1).pdf";
import acc3 from "@/assets/ACCREDITATION.pdf";
import acc4 from "@/assets/Accreditation letters.jpeg";
import acc5 from "@/assets/ACCREDITATION (1).pdf";
import acc6 from "@/assets/1685641988316_DOC-20180629-WA0007(1)(1).pdf";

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

const REPORTS = [
  {
    title: "PAWP Official Report",
    description: "Detailed report on Pan African Women Projects initiatives.",
    file: rep1,
    filename: "REPORT_PAWP_001_081831.pdf",
  },
  {
    title: "Sierra Leone 2023 Report",
    description: "Observation mission and activity report for Sierra Leone 2023.",
    file: rep2,
    filename: "SIERRA_LEONE_2023_REPORT.pdf",
  },
];

const ACCREDITATIONS = [
  {
    title: "Malawi 2019 Accreditation",
    description: "Official accreditation letter for the 2019 Malawi mission.",
    file: acc1,
    filename: "MALAWI_2019_ACCREDITATION_LETTER.pdf",
  },
  {
    title: "Gambia Accreditation",
    description: "Official accreditation letter for operations in The Gambia.",
    file: acc2,
    filename: "Gambia_Accreditation_Letter.pdf",
  },
  {
    title: "PAWP Accreditation 1",
    description: "Continental accreditation and recognition document.",
    file: acc3,
    filename: "ACCREDITATION.pdf",
  },
  {
    title: "Accreditation Letters (Image)",
    description: "Scanned copies of accreditation letters.",
    file: acc4,
    filename: "Accreditation_letters.jpeg",
  },
  {
    title: "PAWP Accreditation 2",
    description: "Additional official accreditation document.",
    file: acc5,
    filename: "ACCREDITATION_2.pdf",
  },
  {
    title: "Observation Mission Accreditation",
    description: "Formal documentation and certification for observation missions.",
    file: acc6,
    filename: "PAWP_Mission_Accreditation.pdf",
  },
];

const VIDEOS = [
  {
    title: "PAWP Takes Campaign On PVC Collection To Nassarawa",
    videoId: "GdtYTcQ2NUc"
  },
  {
    title: "Pan African Women Project, PWAP carried out a PVC collection sensitisation drive in the Federal Capital Territory, Abuja",
    videoId: "MOy0zAsHiZg"
  },
  {
    title: "NGO, INEC Emback On PVC Collection Sensitisation in Owerri",
    videoId: "mcc8NLjnCNk"
  }
];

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
        <div className="container-pa max-w-4xl text-center">
          <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold mb-2">Foundation of Observation</div>
          <h2 className="text-4xl font-display text-primary">Pan African Women Conference 2009</h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            The 2009 conference strengthened PAWP's continental presence and laid the foundation for subsequent advocacy on electoral participation, peace mediation, and economic empowerment. It produced a robust network of women leaders who became foundational partners in PAWP's continental election observation and democracy programmes.
          </p>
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

      {/* Video Coverage Section */}
      <section className="py-24 bg-white">
        <div className="container-pa max-w-6xl">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-display text-primary flex items-center justify-center gap-3">
              <PlayCircle className="h-10 w-10 text-gold" />
              Media Coverage
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">Watch news reports and coverage of our observation and sensitization missions.</p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {VIDEOS.map((video, idx) => (
              <div key={idx} className="bg-card rounded-2xl overflow-hidden border border-border shadow-sm flex flex-col hover:-translate-y-1 transition-transform duration-300">
                <div className="aspect-video w-full">
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${video.videoId}`}
                    title={video.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-lg font-display text-foreground leading-snug">
                    {video.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Observation Documents Section */}
      <section className="py-24 bg-secondary">
        <div className="container-pa max-w-5xl">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-display text-primary">Observation Reports & Credentials</h2>
            <p className="mt-4 text-lg text-muted-foreground">Access official mission reports and formal accreditation letters recognizing PAWP's observation activities.</p>
          </div>

          <div className="mb-12">
            <h3 className="text-3xl font-display text-primary flex items-center gap-3">
              <FileText className="h-8 w-8 text-gold" />
              Reports
            </h3>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {REPORTS.map((doc, idx) => (
              <div key={idx} className="bg-card rounded-2xl p-6 border border-border shadow-sm flex flex-col items-start hover:-translate-y-1 transition-transform duration-300">
                <div className="bg-primary/10 p-3 rounded-xl mb-4 text-primary">
                  <FileText className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-display text-foreground mb-2 leading-tight">
                  {doc.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-6 flex-grow">
                  {doc.description}
                </p>
                <a
                  href={doc.file}
                  download={doc.filename}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gold text-gold-foreground font-semibold rounded-lg hover:bg-orange-pa transition-colors shadow-sm"
                >
                  <Download className="h-4 w-4" />
                  Download
                </a>
              </div>
            ))}
          </div>

          <div className="mt-20 mb-12">
            <h3 className="text-3xl font-display text-primary flex items-center gap-3">
              <ShieldCheck className="h-8 w-8 text-gold" />
              Accreditation Letters
            </h3>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ACCREDITATIONS.map((doc, idx) => (
              <div key={idx} className="bg-card rounded-2xl p-6 border border-border shadow-sm flex flex-col items-start hover:-translate-y-1 transition-transform duration-300">
                <div className="bg-primary/10 p-3 rounded-xl mb-4 text-primary">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-display text-foreground mb-2 leading-tight">
                  {doc.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-6 flex-grow">
                  {doc.description}
                </p>
                <a
                  href={doc.file}
                  download={doc.filename}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors shadow-sm"
                >
                  <Download className="h-4 w-4" />
                  Download
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
