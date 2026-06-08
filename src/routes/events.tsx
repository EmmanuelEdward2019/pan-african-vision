import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import democracy from "@/assets/democracy.jpg";
import { EventCarousel } from "@/components/event-carousel";
import { Download, ChevronDown, ChevronUp, MapPin, Calendar, Image as ImageIcon } from "lucide-react";

import pawaProgramPdf from "@/assets/PAWA LIBERIA AWARD PROGRAMME PAGINATION 2.pdf";

// 2024 Images
import ev2024_1 from "@/assets/event8.jpeg";
import ev2024_2 from "@/assets/event 10.jpeg";
import ev2024_3 from "@/assets/event 8.jpeg";
import ev2024_4 from "@/assets/Event 4.jpeg";
import ev2024_5 from "@/assets/event 11.jpeg";
import ev2024_6 from "@/assets/event 12.jpeg";
import ev2024_7 from "@/assets/event 13.jpeg";
import ev2024_8 from "@/assets/event 14.jpeg";
import ev2024_9 from "@/assets/event 15.jpeg";
import ev2024_10 from "@/assets/event 16.jpeg";
import ev2024_11 from "@/assets/Event 17.jpeg";
import awErtamar from "@/assets/ERTAMAR.png";
import awFuture from "@/assets/FUTURE.png";
import awJzyno from "@/assets/JZYNO.png";
import awMal from "@/assets/MAL.png";
import awSteta from "@/assets/STETA.png";

// 2012 Images
import aw2012_1 from "@/assets/Awards1.jpeg";
import aw2012_2 from "@/assets/Awards2.jpeg";
import aw2012_3 from "@/assets/Awards3.jpeg";
import aw2012_4 from "@/assets/Awards4.jpeg";
import aw2012_5 from "@/assets/Awards5.jpeg";
import aw2012_6 from "@/assets/Awards6.jpeg";
import aw2012_7 from "@/assets/Awards7.jpeg";
import aw2012_8 from "@/assets/Awards8.jpeg";
import aw2012_9 from "@/assets/Awards9.jpeg";
import aw2012_10 from "@/assets/Awards10.jpeg";
import aw2012_11 from "@/assets/Awards11.jpeg";
import aw2012_12 from "@/assets/Awards12.jpeg";
import aw2012_13 from "@/assets/Awards13.jpeg";
import aw2012_14 from "@/assets/Awards14.jpeg";
import aw2012_15 from "@/assets/Awards15.jpeg";
import aw2012_16 from "@/assets/Awards16.jpeg";
import aw2012_17 from "@/assets/Awards17.jpeg";

// 2009 Images
import aw2009 from "@/assets/Pan African Women Conference 2009.jpeg";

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

const EVENTS_DATA = [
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
    gallery: [ed1, ed2, ed3, ed4, ed5, ed6, ed7, ed8, ed9, ed10, ed11, ed12, ed13, ed14, ed15, ed16],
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
    id: "liberia-2024",
    title: "African Youths Development Entertainment Awards Night 2024",
    date: "March 15, 2024",
    location: "Monrovia, Liberia",
    theme: "EMPOWERING YOUTHS TO EXCELL",
    preview: "A West African edition held in Liberia focusing on promoting talented youths in entertainment.",
    content: (
      <>
        <p>
          The Awards was a West African edition held in Liberia at the Ocean Drive Beach & Resort, Sinkor, Congo Town, Monrovia. The ceremony is part of the Pan African Women Project, focusing on promoting talented youths in entertainment in Liberia and West Africa as a whole.
        </p>
        <p>
          The event was honored by the presence of Madam Macdella Cooper (Special Advisor to the President of Liberia on Political Affairs, representing the First Lady HE Madam Katumu Boakai), Dr. Mrs Eno Ben Udensi (Head of Mission PAWP), and Hon. Augusta James Teima (Minister of Sports Sierra Leone).
        </p>

        <h4 className="text-primary font-display text-2xl mt-8 mb-4">Awards Categories</h4>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-white p-6 rounded-2xl border border-border shadow-sm">
            <h5 className="font-bold text-lg mb-3">1. Talented Liberian Youths in Entertainment</h5>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li><strong>Weyetta Rosemarie Mckeever (Sassy MC)</strong></li>
              <li><strong>Future D. Doe</strong></li>
              <li><strong>Malcolm Li Smith</strong></li>
              <li><strong>Tan Tan Boakai</strong></li>
              <li><strong>Mariama Tuzee Toure</strong></li>
              <li><strong>Wally Alicia Loveland (De Licia)</strong></li>
              <li><strong>Duke Blaq</strong></li>
              <li><strong>Steta Tweet Jah</strong></li>
              <li><strong>Gladys Gorwor Kota</strong></li>
              <li><strong>Jonatha Lee Pratt (Jzyno)</strong></li>
              <li><strong>Dat Way Ezzy</strong></li>
              <li><strong>Ertamar Thompson</strong></li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-border shadow-sm">
            <h5 className="font-bold text-lg mb-3">2. Talented Youths in Entertainment in West Africa</h5>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li><strong>Mr. Throne Walltam Griffin Jnr (D.J. Dollar)</strong></li>
              <li><strong>Michael Kanessie (Tripple Hardest)</strong></li>
              <li><strong>Lady Quincy K Prinnce</strong></li>
              <li><strong>Maya Blu</strong></li>
              <li><strong>Charles Chibueze Chukwu (Crayon)</strong></li>
              <li><strong>Desmond Kwesi Blackmore (D Black)</strong></li>
            </ul>
            <h5 className="font-bold text-lg mb-2 mt-6">3. Promoters of Youths Empowerment</h5>
            <p className="text-sm text-muted-foreground">Recognizing key figures collaborating with governments and NGOs to drive investment and job creation.</p>
          </div>
        </div>
      </>
    ),
    awardees: [awErtamar, awFuture, awJzyno, awMal, awSteta],
    gallery: [ev2024_1, ev2024_2, ev2024_3, ev2024_4, ev2024_5, ev2024_6, ev2024_7, ev2024_8, ev2024_9, ev2024_10, ev2024_11],
    download: pawaProgramPdf,
  },
  {
    id: "nigeria-2012",
    title: "African Fashion Competition and Awards 2012",
    date: "November 22, 2012",
    location: "Uyo, Akwa Ibom, Nigeria",
    theme: "Promoting African Heritage and Creative Enterprise",
    preview: "Empowering African youths and women to promote creative enterprise across the continent through fashion.",
    content: (
      <>
        <p>
          Hosted at Le Méridien Hotel, Uyo, this event was part of our mandate to empower African youths and women to promote creative enterprise across the continent.
        </p>
        <div className="grid md:grid-cols-2 gap-8 mt-6">
          <div>
            <h4 className="text-lg font-bold text-primary">Objectives</h4>
            <ul className="list-disc pl-5 text-muted-foreground text-sm space-y-1">
              <li>Discover and showcase emerging fashion talents across Africa</li>
              <li>Create a platform for economic empowerment for women & youth</li>
              <li>Promote African fabrics, heritage, and identity</li>
              <li>Facilitate networking between designers, investors, and markets</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold text-primary">Key Highlights</h4>
            <ul className="list-disc pl-5 text-muted-foreground text-sm space-y-1">
              <li><strong>Participation:</strong> Designers from Nigeria, Ghana, Benin Republic, Kenya, South Africa, Cote d'Ivoire, and the diaspora.</li>
              <li><strong>Categories:</strong> Traditional African Wear, Contemporary Afro-Fusion, Accessories & Beadwork.</li>
              <li><strong>Awards:</strong> Cash prizes, sewing equipment, scholarships, and international exhibition slots.</li>
            </ul>
          </div>
        </div>
        <div className="bg-primary/5 p-6 rounded-2xl mt-8">
          <h4 className="text-primary font-bold">Impact & Legacy</h4>
          <p className="text-sm text-muted-foreground mt-2">
            The event provided visibility for over 40 emerging designers, with 3 winners securing export contracts for their collections. It established PAWP's footprint in creative industry advocacy.
          </p>
        </div>
      </>
    ),
    gallery: [aw2012_1, aw2012_2, aw2012_3, aw2012_4, aw2012_5, aw2012_6, aw2012_7, aw2012_8, aw2012_9, aw2012_10, aw2012_11, aw2012_12, aw2012_13, aw2012_14, aw2012_15, aw2012_16, aw2012_17],
  },
  {
    id: "southafrica-2009",
    title: "Pan African Women Conference 2009",
    date: "2009",
    location: "Sandton Convention Centre, Johannesburg",
    theme: "African Women: Repositioning for Leadership, Peace and Development",
    preview: "A landmark gathering of African women leaders, policymakers, civil society actors, and development partners.",
    content: (
      <>
        <p>
          The <em>Pan African Women Conference 2009</em> was convened by Pan African Women Projects at the Sandton Convention Centre, Johannesburg, as a landmark gathering of African women leaders, policymakers, civil society actors, and development partners.
        </p>
        <div className="grid md:grid-cols-2 gap-8 mt-6">
          <div>
            <h4 className="text-lg font-bold text-primary">Objectives</h4>
            <ul className="list-disc pl-5 text-muted-foreground text-sm space-y-1">
              <li>Advance women's political participation</li>
              <li>Leadership in governance and peacebuilding</li>
              <li>Address key challenges: poverty, HIV/AIDS, conflict</li>
              <li>Build a continental network for advocacy</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold text-primary">Key Highlights</h4>
            <ul className="list-disc pl-5 text-muted-foreground text-sm space-y-1">
              <li><strong>Attendance:</strong> Over 800 delegates including ministers, traditional leaders, and entrepreneurs.</li>
              <li><strong>Panels:</strong> Discussions on elected office, peace, trade.</li>
              <li><strong>Presentation:</strong> 1st Blueprint of PAN AFRICAN WOMEN TRUST FUND AND BANK.</li>
            </ul>
          </div>
        </div>
        <div className="bg-primary/5 p-6 rounded-2xl mt-8">
          <h4 className="text-primary font-bold">Notable Guests & Impact</h4>
          <p className="text-sm text-muted-foreground mt-2">
            Notable attendees included Her Excellency Dr Mrs Joyce Banda, Madam Khadidja Hamdi, and representatives from UN Women. The conference laid the foundation for subsequent advocacy on electoral participation and peace mediation.
          </p>
        </div>

        <div className="mt-12">
          <h4 className="font-display text-xl mb-4 text-primary">Event Pictures</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl overflow-hidden shadow-sm flex flex-col bg-black/5">
              <img src={aw2009} alt="Pan African Women Conference 2009" className="w-full h-auto object-contain flex-grow" loading="lazy" />
              <div className="p-3 bg-secondary/80 text-center border-t border-border">
                <p className="text-xs font-medium text-muted-foreground">Photo with Speakers and VIPs at PAN AFRICAN WOMEN CONFERENCE 2009, Sandton, South Africa.</p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-sm border-2 border-dashed border-border flex flex-col gap-3 items-center justify-center p-8 text-center bg-primary/5 min-h-[300px]">
              <ImageIcon className="h-8 w-8 text-muted-foreground/50" />
              <p className="text-muted-foreground font-medium">New picture coming soon...</p>
            </div>
          </div>
        </div>
      </>
    ),
  },
];

function EventCard({ event, index }: { event: any; index: number }) {
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <div className={`bg-card rounded-3xl border ${expanded ? 'border-primary/20 shadow-lg' : 'border-border shadow-sm'} overflow-hidden transition-all duration-300`}>
      <div 
        className="p-6 md:p-8 lg:p-10 cursor-pointer flex flex-col md:flex-row md:items-start justify-between gap-6 hover:bg-secondary/30 transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex-1">
          {(event.date || event.location) && (
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-gold uppercase tracking-wider mb-3">
              {event.date && <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {event.date}</span>}
              {event.location && <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {event.location}</span>}
            </div>
          )}
          <h3 className="text-2xl md:text-4xl font-display text-primary">{event.title}</h3>
          {event.theme && <p className="text-lg font-medium text-muted-foreground italic mt-2">"{event.theme}"</p>}
          {!expanded && <p className="mt-4 text-muted-foreground">{event.preview}</p>}
        </div>
        
        <button 
          className={`flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full transition-colors ${expanded ? 'bg-primary text-primary-foreground' : 'bg-primary/5 hover:bg-primary/10 text-primary'}`}
          aria-label={expanded ? "Collapse Details" : "Expand Details"}
        >
          {expanded ? <ChevronUp className="h-6 w-6" /> : <ChevronDown className="h-6 w-6" />}
        </button>
      </div>

      <div className={`transition-all duration-500 ease-in-out overflow-hidden ${expanded ? "max-h-[15000px] opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="p-6 md:p-8 lg:p-10 bg-secondary/20 border-t border-border">
          <div className="prose prose-lg prose-p:text-muted-foreground max-w-none">
            {event.content}
          </div>

          {event.download && (
            <div className="mt-8 flex">
              <a href={event.download} download className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 font-semibold text-gold-foreground hover:bg-gold/90 transition-colors shadow-sm">
                <Download className="h-5 w-5" />
                Download Program
              </a>
            </div>
          )}

          {event.awardees && (
            <div className="mt-12 pt-8 border-t border-border">
              <h4 className="font-display text-2xl mb-6 text-primary">Meet the Awardees</h4>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {event.awardees.map((img: string, i: number) => (
                  <div key={i} className="rounded-2xl overflow-hidden shadow-sm bg-white flex items-center justify-center border border-border/50 p-4">
                    <img src={img} alt="Awardee" className="w-full h-auto object-contain hover:scale-105 transition-transform duration-300" loading="lazy" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {event.gallery && event.gallery.length > 0 && (
            <div className="mt-12">
              <h4 className="font-display text-2xl mb-6 text-primary">Event Gallery</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {event.gallery.map((img: string, i: number) => (
                  <div key={i} className="rounded-xl overflow-hidden shadow-sm bg-black/5 group cursor-pointer aspect-square relative">
                    <img src={img} alt={`Gallery ${i}`} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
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
          <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Upcoming Event</div>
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

      {/* Past Events Directory */}
      <section className="py-24 bg-secondary">
        <div className="container-pa">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-5xl font-display text-primary">Our Past Events & Legacy</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Explore the milestones and landmark gatherings that have shaped the Pan African Women Projects over the years. Click on any event to view its full details and gallery.
            </p>
          </div>

          <div className="max-w-5xl mx-auto flex flex-col gap-8">
            {EVENTS_DATA.map((event, index) => (
              <EventCard key={event.id} event={event} index={index} />
            ))}
          </div>
        </div>
      </section>

      <EventCarousel />
    </>
  );
}
