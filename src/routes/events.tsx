import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import democracy from "@/assets/democracy.jpg";
import eventHeader from "@/assets/Event Header.jpeg";
import { EventCarousel } from "@/components/event-carousel";
import { EventCard } from "@/components/EventCard";
import newEvent2026 from "@/assets/Pan African Event 2026.jpg.jpeg";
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


export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Current Events — The Voice of Democracy | PAWP" },
      { name: "description", content: "Join 'The Voice of Democracy' — PAWP's flagship civic engagement event championing women's voices in African democracy." },
      { property: "og:image", content: eventHeader },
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
      <div className="space-y-8">
        <div>
          <h4 className="text-xl font-display text-primary mb-3">Background</h4>
          <p>
            The <em>Pan African Women Conference 2009</em> was convened by Pan African Women Projects at the Sandton Convention Centre, Johannesburg, as a landmark gathering of African women leaders, policymakers, civil society actors, and development partners.
          </p>
        </div>

        <div>
          <h4 className="text-xl font-display text-primary mb-3">Objectives</h4>
          <p className="mb-2 font-medium">Unite African women from the 54 nations and the diaspora to set a common agenda for gender equality:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Advance women’s political participation</li>
            <li>Leadership in governance and peacebuilding</li>
            <li>Address key challenges affecting women: poverty, HIV/AIDS, conflict, and economic exclusion</li>
            <li>Build a continental network for advocacy, mentorship, and resource mobilization</li>
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-display text-primary mb-3">Key Highlights</h4>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Attendance:</strong> Over 800 delegates including ministers, parliamentarians, traditional leaders, entrepreneurs, and grassroots organizers from across Africa and the diaspora.</li>
            <li><strong>High-Level Panels:</strong> Discussions on women in elected office, peace and security, trade, and health.</li>
            <li><strong>Presentation:</strong> 1ST blueprint of PAN AFRICAN WOMEN TRUST FUND AND BANK.</li>
            <li><strong>Resolutions Adopted:</strong> The <em>Sandton Declaration on African Women’s Leadership</em> calling for 50/50 gender representation and stronger legal frameworks.</li>
            <li><strong>Side Events:</strong> Exhibition of women-led enterprises, youth intergenerational dialogue, and skills workshops.</li>
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-display text-primary mb-3">Notable Guests</h4>
          <p className="leading-relaxed">
            Her Excellency, Dr Mrs Joyce Banda (Vice President of Malawi, Special Guest of Honour/Keynote Speaker); Madam Khadidja Hamdi (First Lady of Sahrawi Arab Democratic Republic); Dr Erieka Bernard (Founder and Head of Mission of the AU African Diaspora Forum); Hon Marlene Mungunda (Minister of Gender, Equality and Child Welfare Namibia); Madam Beatrice Wabudeya (Hon Minister For the Presidency, Uganda); Madam Patricia Kaliati (Hon Minister of Women Affairs & Social Development, Malawi); Madam Pauline Taleen (former Deputy Governor Plateau State, Nigeria); representatives of the First Lady of Burkina Faso Madam Chantal Compaore; representative of the First Lady of Egypt Her Excellency Suzanne Mubarak; AU officials, members of the diplomatic core, UN Women representatives, and leading African women in business and politics from many nations in Africa.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-4">
          <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10">
            <h4 className="text-lg font-display text-primary mb-2">Impact</h4>
            <p className="text-sm">
              The 2009 conference strengthened PAWP’s continental presence and laid the foundation for subsequent advocacy on electoral participation, peace mediation, and economic empowerment. It produced a network of women leaders who became partners in PAWP’s election observation and democracy programmes.
            </p>
          </div>
          <div className="p-6 bg-secondary/30 rounded-2xl border border-border">
            <h4 className="text-lg font-display text-primary mb-2">Legacy</h4>
            <p className="text-sm">
              The Sandton Conference marked PAWP’s emergence as a key convener of African women’s voices, positioning the organization for future high-level engagements on democracy, governance, and sustainable development.
            </p>
          </div>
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
      </div>
    ),
  },
];


function EventsPage() {
  const target = new Date("2026-09-15T09:00:00Z");
  const c = useCountdown(target);
  return (
    <>
      <section className="relative pt-40 pb-32 text-white overflow-hidden">
        <img src={eventHeader} alt="" className="absolute inset-0 h-full w-full object-cover" />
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

      {/* Featured Upcoming Event Flyer */}
      <section className="py-20 bg-white">
        <div className="container-pa">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center space-x-2 bg-primary/5 border border-primary/10 px-5 py-2 rounded-full mb-6">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                </span>
                <span className="text-xs uppercase tracking-[0.2em] text-primary font-bold">Featured Upcoming Event</span>
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img src={newEvent2026} alt="Pan African Event 2026" className="w-full h-auto object-contain" />
            </div>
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
