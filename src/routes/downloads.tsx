import { createFileRoute } from "@tanstack/react-router";
import { Download, FileText, ShieldCheck } from "lucide-react";

import rep1 from "@/assets/REPORT PAWP 001_081831.pdf";
import rep2 from "@/assets/SIERRA LEONE 2023 REPORT 1.pdf";

import acc1 from "@/assets/MALAWI 2019 ACCREDITATI9N LETTER.pdf";
import acc2 from "@/assets/Gambia Accreditation Letter(1).pdf";
import acc3 from "@/assets/ACCREDITATION.pdf";
import acc4 from "@/assets/Accreditation letters.jpeg";
import acc5 from "@/assets/ACCREDITATION (1).pdf";
import acc6 from "@/assets/1685641988316_DOC-20180629-WA0007(1)(1).pdf";

export const Route = createFileRoute("/downloads")({
  head: () => ({
    meta: [
      { title: "Downloads — Resources & Documents | PAWP" },
      { name: "description", content: "Download official documents, reports, and accreditation letters from Pan African Women Projects." },
    ],
  }),
  component: DownloadsPage,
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

function DownloadsPage() {
  return (
    <>
      <section className="relative pt-40 pb-24 bg-primary text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/80 to-primary" />
        <div className="container-pa relative text-center">
          <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Resources</div>
          <h1 className="mt-4 text-5xl md:text-7xl font-display leading-[1] max-w-4xl mx-auto text-balance">
            Official <span className="italic text-gold">Downloads.</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-white/80">
            Access and download our official reports, observation mission documents, and accreditation letters.
          </p>
        </div>
      </section>

      <section className="py-24 bg-secondary">
        <div className="container-pa max-w-5xl">
          <div className="mb-12">
            <h2 className="text-3xl font-display text-primary flex items-center gap-3">
              <FileText className="h-8 w-8 text-gold" />
              Reports
            </h2>
            <p className="mt-2 text-muted-foreground">Download our official mission and activity reports.</p>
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
            <h2 className="text-3xl font-display text-primary flex items-center gap-3">
              <ShieldCheck className="h-8 w-8 text-gold" />
              Accreditation Letters
            </h2>
            <p className="mt-2 text-muted-foreground">Official documents granting accreditation for election observation and continental activities.</p>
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
