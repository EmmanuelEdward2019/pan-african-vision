import { createFileRoute } from "@tanstack/react-router";
import democracy from "@/assets/democracy.jpg";
import obsHeader from "@/assets/observe.jpeg";
import africaMap from "@/assets/Pan African.png";
import { FileText, ShieldCheck, Vote, Download, PlayCircle } from "lucide-react";
import { EventCard } from "@/components/EventCard";
import { MediaScrollTicker } from "@/components/MediaScrollTicker";
import ariseVideo from "@/assets/INT'L OBSERVER ON ELECTION.mp4";

// Workshop Images (Malawi)
import wk1 from "@/assets/workshop1.jpeg";
import wk2 from "@/assets/workshop2.jpeg";
import wk3 from "@/assets/Workshop3.jpeg";
import wk4 from "@/assets/Workshop4.jpeg";
import wk5 from "@/assets/workshop5.jpeg";
import wk6 from "@/assets/workshop6.jpeg";
import wk7 from "@/assets/workshop7.jpeg";
import wk8 from "@/assets/workshop8.jpeg";
import wk9 from "@/assets/workshop9.jpeg";
import wk10 from "@/assets/WORKSHOP10.jpeg";
import wk11 from "@/assets/workshop11.jpeg";
import wk12 from "@/assets/workshop12.jpeg";
import wk14 from "@/assets/workshop14.jpeg";
import wk15 from "@/assets/workshop15.jpeg";
import wk16 from "@/assets/workshop16.jpeg";
import wk17 from "@/assets/workshop17.jpeg";
import wk18 from "@/assets/workshop18.jpeg";

// Election Day Images (Malawi)
import ed1 from "@/assets/election day1.jpeg";
import ed2 from "@/assets/election day2.jpeg";
import ed3 from "@/assets/election day 3.jpeg";
import ed4 from "@/assets/election day 4.jpeg";
import ed5 from "@/assets/election day 5.jpeg";
import ed6 from "@/assets/election day6.jpeg";
import ed7 from "@/assets/election day7.jpeg";
import ed8 from "@/assets/election day8.jpeg";
import ed9 from "@/assets/election day9.jpeg";
import ed10 from "@/assets/election day10.jpeg";
import ed11 from "@/assets/election day11.jpeg";
import ed12 from "@/assets/election day12.jpeg";
import ed13 from "@/assets/election day13.jpeg";
import ed14 from "@/assets/election day14.jpeg";
import ed15 from "@/assets/election day15.jpeg";
import ed16 from "@/assets/election day16.jpeg";
import malawi from "@/assets/malawi.jpeg";

// Botswana Presidential Election Images
import bots1 from "@/assets/Botswana 1.jpeg";
import bots2 from "@/assets/Botswana2.jpeg";
import bots3 from "@/assets/Botswana3.jpeg";
import bots4 from "@/assets/Botswana4.jpeg";
import bots5 from "@/assets/Botswana5.jpeg";
import bots6 from "@/assets/Botswana6.jpeg";
import bots7 from "@/assets/Botswana7.jpeg";
import bots8 from "@/assets/Botswana8.jpeg";
import bots9 from "@/assets/Botswana9.jpeg";
import bots10 from "@/assets/Botswana10.jpeg";
import bots11 from "@/assets/Botswana11.jpeg";
import bots12 from "@/assets/Botswana12.jpeg";
import bots13 from "@/assets/Botswana13.jpeg";

// Owerri Sensitization Drive Images
import ow1 from "@/assets/owerri1.jpeg";
import ow2 from "@/assets/owerri 2.jpeg";
import ow3 from "@/assets/owerri3.jpeg";
import ow4 from "@/assets/owerri 4.jpeg";
import ow5 from "@/assets/owerri5.jpeg";
import ow6 from "@/assets/owerri6.jpeg";
import ow7 from "@/assets/owerri7.jpeg";
import ow8 from "@/assets/owerri8.jpeg";
import ow9 from "@/assets/owerri9.jpeg";
import ow10 from "@/assets/owerri10.jpeg";
import ow11 from "@/assets/owerri11.jpeg";
import ow12 from "@/assets/owerri12.jpeg";
import ow13 from "@/assets/owerri13.jpeg";
import ow14 from "@/assets/owerri14.jpeg";

// Shagari Sensitization Images
import sh1 from "@/assets/shagari 1.jpeg";
import sh2 from "@/assets/shagari 2.jpeg";
import sh3 from "@/assets/shagari 3.jpeg";
import sh4 from "@/assets/shagari 4.jpeg";
import sh5 from "@/assets/shagari 5.jpeg";
import sh6 from "@/assets/shagari 6.jpeg";
import sh7 from "@/assets/shagari 7.jpeg";
import sh8 from "@/assets/shagari 8.jpeg";
import sh9 from "@/assets/shagari 9.jpeg";
import sh10 from "@/assets/shagari 10.jpeg";
import sh12 from "@/assets/shagari 12.jpeg";
import sh14 from "@/assets/shagari 14.jpeg";
import sh15 from "@/assets/shagari 15.jpeg";

// Osun Women March Images
import ma1 from "@/assets/Match.jpeg";
import ma2 from "@/assets/Match 2.jpeg";
import ma3 from "@/assets/Match 3.jpeg";
import ma4 from "@/assets/Match 4.jpeg";
import ma5 from "@/assets/Match 5.jpeg";
import ma6 from "@/assets/Match 6.jpeg";
import ma7 from "@/assets/Match 7.jpeg";
import ma8 from "@/assets/Match 8.jpeg";
import ma9 from "@/assets/Match 9.jpeg";
import ma10 from "@/assets/Match 10.jpeg";
import ma11 from "@/assets/Match 11.jpeg";
import ma13 from "@/assets/Match 13.jpeg";
import ma14 from "@/assets/Match 14.jpeg";
import ma15 from "@/assets/Match 15.jpeg";
import ma16 from "@/assets/Match 16.jpeg";

// Oyo Market Sensitization Images
import oyo1 from "@/assets/Oyo.jpeg";
import oyo2 from "@/assets/Oyo2.jpeg";
import oyo3 from "@/assets/Oyo 3.jpeg";
import oyo4 from "@/assets/Oyo 4.jpeg";
import oyo5 from "@/assets/Oyo 5.jpeg";
import oyo6 from "@/assets/Oyo 6.jpeg";
import oyo7 from "@/assets/Oyo 7.jpeg";
import oyo8 from "@/assets/Oyo 8.jpeg";
import oyo9 from "@/assets/Oyo 9.jpeg";
import oyo10 from "@/assets/Oyo 10.jpeg";

// Itam PVC Drive Images
import it1 from "@/assets/Itam 1.jpeg";
import it2 from "@/assets/Itam 2.jpeg";
import it3 from "@/assets/Itam 3.jpeg";
import it4 from "@/assets/Itam 4.jpeg";
import it5 from "@/assets/Itam 5.jpeg";
import it6 from "@/assets/Itam 6.jpeg";
import it7 from "@/assets/Itam 7.jpeg";
import it8 from "@/assets/Itam 8.jpeg";
import it9 from "@/assets/Itam 9.jpeg";
import it10 from "@/assets/Itam 10.jpeg";
import it11 from "@/assets/Itam 11.jpeg";
import it12 from "@/assets/Itam 12.jpeg";
import it13 from "@/assets/Itam 13.jpeg";
import it14 from "@/assets/Itam 14.jpeg";
import it15 from "@/assets/Itam 15.jpeg";
import it16 from "@/assets/Itam 16.jpeg";
import it17 from "@/assets/Itam 17.jpeg";
import it18 from "@/assets/Itam 18.jpeg";
import it19 from "@/assets/Itam 19.jpeg";
import it20 from "@/assets/Itam 20.jpeg";
import it21 from "@/assets/Itam 21.jpeg";


import rep1 from "@/assets/REPORT PAWP 001_081831.pdf";
import rep2 from "@/assets/SIERRA LEONE 2023 REPORT 1.pdf";
import rep3 from "@/assets/REPORT PAWP LIBERIA 2023 PRESIDENTIAL ELECTION.pdf";
import rep4 from "@/assets/AKWA IBOM REPORT 2023 PDF.pdf";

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
      { property: "og:image", content: obsHeader },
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
  {
    title: "Liberia 2023 Presidential Election Report",
    description: "Official PAWP observation report for the Liberia 2023 Presidential Election.",
    file: rep3,
    filename: "REPORT_PAWP_LIBERIA_2023_PRESIDENTIAL_ELECTION.pdf",
  },
  {
    title: "Akwa Ibom 2023 Report",
    description: "Official PAWP observation report for the Akwa Ibom 2023 Election.",
    file: rep4,
    filename: "AKWA_IBOM_REPORT_2023.pdf",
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

const VIDEOS: { title: string; subtitle?: string; videoId?: string; videoSrc?: string }[] = [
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
  },
  {
    title: "Osun Governorship Election: International Observer Reacts To Outcome",
    videoId: "u2eUk_xZIyI"
  },
  {
    title: "PAWP Wants INEC To Engage More Women In Political Participation",
    videoId: "GaUK7tobicQ"
  },
  {
    title: "In the news: Arise News - PAWP reacts on the election of Sierra Leone",
    videoSrc: ariseVideo
  },
  {
    title: "PAWP ask that democracy be allowed to thrive in Kano State",
    subtitle: "Kano Tribunal Judgment: CSOs Call On Judiciary To Uphold Justice",
    videoId: "kae-kyxNkII"
  },
  {
    title: "Ekiti Governorship Election: I.N.E.C. Distribute Sensitive Materials | NEWS",
    videoId: "oMo5vyNJf7E"
  }
];

const OBSERVATION_EVENTS_DATA = [
  {
    id: "botswana-election-observation",
    title: "PAN AFRICAN WOMEN PROJECTS OBSERVATION MISSION AT BOTSWANA PRESIDENTIAL ELECTION",
    date: "3rd October, 2019",
    location: "Botswana",
    theme: "Observation Mission",
    preview: "Pan African Women Projects field observation during the Botswana Presidential Election.",
    content: (
      <>
        <p>
          Pan African Women Projects deployed an observation mission for the Presidential Election in Botswana on the 3rd of October, 2019.
        </p>
        <p>
          Our team of observers worked to ensure the electoral process was free, fair, and transparent, promoting democratic values and peaceful transitions.
        </p>
      </>
    ),
    gallery: [bots1, bots2, bots3, bots4, bots5, bots6, bots7, bots8, bots9, bots10, bots11, bots12, bots13],
  },
  {
    id: "malawi-workshop",
    title: "Sensitization Workshop in Lilongwe, Malawi",
    date: "",
    location: "Lilongwe, Malawi",
    theme: "Providing a credible Malawi General Election",
    preview: "Pan African Women Projects sensitization workshop in Malawi in collaboration with the Malawi Electoral Commission.",
    content: (
      <>
        <p>
          The Pan African Women Projects convened a crucial sensitization workshop in Lilongwe, Malawi, working in direct collaboration with the Malawi Electoral Commission.
        </p>
        <p>
          This event was dedicated to ensuring a highly credible, inclusive, and transparent Malawi General Election. By educating and empowering local women leaders, civic educators, and community members, the workshop aimed to foster peaceful electoral participation and robust democratic governance across the nation.
        </p>
      </>
    ),
    gallery: [wk1, wk2, wk3, wk4, wk5, wk6, wk7, wk8, wk9, wk10, wk11, wk12, wk14, wk15, wk16, wk17, wk18],
  },
  {
    id: "malawi-election-day",
    title: "Election Day during Malawi General Elections",
    date: "",
    location: "Malawi",
    theme: "Monitoring and Observing the General Election",
    preview: "A follow-up to the sensitization workshop: Pan African Women Projects on the ground during the Malawi General Elections.",
    content: (
      <>
        <p>
          Following our successful sensitization workshop, the Pan African Women Projects team remained on the ground across Malawi to observe and monitor the General Elections.
        </p>
        <p>
          Our presence helped ensure transparency, maintain peace, and support women voters exercising their democratic rights. These election day photos capture the dedication and civic participation of the Malawian people, as well as the active role of PAWP observers in safeguarding the electoral process.
        </p>
      </>
    ),
    gallery: [ed1, ed2, ed3, ed4, ed5, ed6, ed7, ed8, ed9, ed10, ed11, ed12, ed13, ed14, ed15, ed16, malawi],
  },
  {
    id: "owerri-sensitization",
    title: "Sensitization Drive at World Bank Market, Owerri",
    date: "Before 2023 Election",
    location: "World Bank Market, Owerri, Imo State, Nigeria",
    theme: "Voter Education & PVC Drive",
    preview: "Pan African Women Projects driving voter education and PVC collection ahead of the 2023 Nigerian General Elections.",
    content: (
      <>
        <p>
          As part of our commitment to inclusive and active democratic participation, the Pan African Women Projects organized a massive sensitization drive at the World Bank Market in Owerri, Imo State, Nigeria.
        </p>
        <p>
          The focus of this drive was robust Voter Education and accelerating Permanent Voter Card (PVC) collection among women and youths ahead of the 2023 Nigerian General Elections. By engaging directly with traders and community members, we emphasized the power of their vote and equipped them with the necessary information to participate securely and peacefully in the electoral process.
        </p>
      </>
    ),
    gallery: [ow1, ow2, ow3, ow4, ow5, ow6, ow7, ow8, ow9, ow10, ow11, ow12, ow13, ow14],
  },
  {
    id: "shagari-sensitization",
    title: "Women Tasked On Active Participation In Election, PVC Collection",
    date: "Preparation for Nigeria 2023 Election",
    location: "Shehu Shagari Market, Sokoto State, Nigeria",
    theme: "Active Participation and PVC Collection",
    preview: "A sensitization programme at Shehu Shagari Market in collaboration with the INEC gender department.",
    content: (
      <>
        <p>
          In preparation for the Nigeria 2023 General Elections, Pan African Women Projects organized a comprehensive sensitization programme at the Shehu Shagari Market in Sokoto State.
        </p>
        <p>
          Working in direct collaboration with the INEC gender department, the campaign was specifically designed to task women and youths with active political participation. The initiative strongly emphasized the vital importance of collecting their Permanent Voter Cards (PVCs) and exercising their fundamental democratic rights to vote and be heard.
        </p>
        <div className="mt-8 flex">
          <a href="https://leadership.ng/women-tasked-on-active-participation-in-election-pvc-collection/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-6 py-2.5 font-semibold hover:bg-primary/20 transition-colors">
            Read Newspaper Coverage
          </a>
        </div>
      </>
    ),
    gallery: [sh1, sh2, sh3, sh4, sh5, sh6, sh7, sh8, sh9, sh10, sh12, sh14, sh15],
  },
  {
    id: "itam-pvc-drive",
    title: "PVC Drive Exercise in Itam Market",
    date: "Before 2023 Election",
    location: "Itam Market, Uyo, Akwa Ibom State, Nigeria",
    theme: "Voter Education and PVC Collection",
    preview: "A massive PVC collection and voter education drive hosted by Pan African Women Projects at Itam Market, Uyo.",
    content: (
      <>
        <p>
          In a continued push to ensure robust democratic participation, Pan African Women Projects conducted a massive PVC drive exercise at Itam Market in Uyo, Akwa Ibom State.
        </p>
        <p>
          This event focused heavily on voter education, ensuring that women and youth in the commercial hub understand the vital importance of collecting their Permanent Voter Cards and exercising their civic duty in the Nigerian General Elections. The engagement at the grassroots level was instrumental in driving up voter registration and collection metrics in the region.
        </p>
      </>
    ),
    gallery: [it1, it2, it3, it4, it5, it6, it7, it8, it9, it10, it11, it12, it13, it14, it15, it16, it17, it18, it19, it20, it21],
  },
  {
    id: "osun-women-march",
    title: "1,000 Women March in Osun, Promoting a Peaceful 2022 Governorship Election",
    date: "2022",
    location: "Osun State, Nigeria",
    theme: "Peaceful Elections and Active Participation",
    preview: "A massive march of 1,000 women in Osun promoting a peaceful environment for the 2022 Governorship Election.",
    content: (
      <>
        <p>
          In the lead up to the highly anticipated Osun 2022 Governorship Election, Pan African Women Projects organized a massive sensitization march featuring over 1,000 women across Osun State.
        </p>
        <p>
          This powerful demonstration was dedicated to promoting peace, discouraging electoral violence, and encouraging active voter participation. The women's march served as a strong statement that peace is a fundamental prerequisite for a credible democratic process and highlighted the critical role women play in safeguarding electoral integrity.
        </p>
      </>
    ),
    gallery: [ma1, ma2, ma3, ma4, ma5, ma6, ma7, ma8, ma9, ma10, ma11, ma13, ma14, ma15, ma16]
  },
  {
    id: "oyo-market-sensitization",
    title: "Market Sensitization Workshop in partnership with INEC",
    date: "2022",
    location: "Ibadan, Oyo State, Nigeria",
    theme: "Voter Education and Electoral Participation",
    preview: "A grassroots market sensitization workshop in Ibadan, conducted in partnership with INEC to drive voter education.",
    content: (
      <>
        <p>
          In a strategic move to reach grassroots populations, Pan African Women Projects partnered with the Independent National Electoral Commission (INEC) to conduct a targeted market sensitization workshop in Ibadan, Oyo State.
        </p>
        <p>
          This initiative brought vital voter education directly to where women gather daily. By engaging women in the market squares, PAWP successfully disseminated information regarding voter registration, PVC collection, and the importance of peaceful participation in the electoral process, bridging the gap between the electoral management body and everyday citizens.
        </p>
      </>
    ),
    gallery: [oyo1, oyo2, oyo3, oyo4, oyo5, oyo6, oyo7, oyo8, oyo9, oyo10]
  }
];

function ObservationPage() {
  return (
    <>
      <section className="relative pt-40 pb-32 text-white overflow-hidden">
        <img src={obsHeader} alt="" className="absolute inset-0 h-full w-full object-cover" />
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

      <MediaScrollTicker />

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
                  {video.videoId ? (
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
                  ) : video.videoSrc ? (
                    <video
                      controls
                      src={video.videoSrc}
                      title={video.title}
                      className="w-full h-full object-cover"
                    />
                  ) : null}
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-lg font-display text-foreground leading-snug">
                    {video.title}
                  </h3>
                  {video.subtitle && (
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {video.subtitle}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Observation Field Work Section */}
      <section className="py-24 bg-secondary border-t border-border/50">
        <div className="container-pa">
          <div className="mb-16 text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-display text-primary">Sensitization & Field Operations</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Explore our grassroots initiatives, PVC drives, and direct election observation activities across the continent.
            </p>
          </div>
          
          <div className="max-w-5xl mx-auto flex flex-col gap-8">
            {OBSERVATION_EVENTS_DATA.map((event, index) => (
              <EventCard key={event.id} event={event} index={index} />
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
