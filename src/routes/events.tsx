import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import democracy from "@/assets/democracy.jpg";
import pvc from "@/assets/pvc.jpg.asset.json";
import { EventCarousel } from "@/components/event-carousel";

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
import pawaProgramPdf from "@/assets/PAWA LIBERIA AWARD PROGRAMME PAGINATION 2.pdf";
import { Download } from "lucide-react";

import awErtamar from "@/assets/ERTAMAR.png";
import awFuture from "@/assets/FUTURE.png";
import awJzyno from "@/assets/JZYNO.png";
import awMal from "@/assets/MAL.png";
import awSteta from "@/assets/STETA.png";
import { EventGalleryMarquee } from "@/components/event-gallery-marquee";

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
import aw2009 from "@/assets/Pan African Women Conference 2009.jpeg";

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

      {/* Past Events Section Header */}
      <section className="py-24 bg-secondary">
        <div className="container-pa text-center">
          <h2 className="text-5xl font-display text-primary">Our Past Events & Legacy</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore the milestones and landmark gatherings that have shaped the Pan African Women Projects over the years.
          </p>
        </div>
      </section>

      {/* 2024 Event */}
      <section className="py-16">
        <div className="container-pa">
          <div className="bg-card rounded-3xl border border-border overflow-hidden shadow-sm">
            <div className="p-8 lg:p-12">
              <div className="text-sm font-semibold text-gold uppercase tracking-wider mb-2">March 15, 2024 • Monrovia, Liberia</div>
              <h3 className="text-3xl md:text-4xl font-display text-primary">African Youths Development Entertainment Awards Night 2024</h3>
              <p className="text-xl font-medium text-muted-foreground italic mt-2">"EMPOWERING YOUTHS TO EXCELL"</p>
              
              <div className="mt-8 prose prose-lg prose-p:text-muted-foreground max-w-none">
                <p>
                  The Awards was a West African edition held in Liberia at the Ocean Drive Beach & Resort, Sinkor, Congo Town, Monrovia. The ceremony is part of the Pan African Women Project, focusing on promoting talented youths in entertainment in Liberia and West Africa as a whole.
                </p>
                <p>
                  The event was honored by the presence of Madam Macdella Cooper (Special Advisor to the President of Liberia on Political Affairs, representing the First Lady HE Madam Katumu Boakai), Dr. Mrs Eno Ben Udensi (Head of Mission PAWP), and Hon. Augusta James Teima (Minister of Sports Sierra Leone).
                </p>

                <h4 className="text-primary font-display text-2xl mt-8">Awards Categories</h4>
                <div className="grid gap-8 md:grid-cols-2 mt-4">
                  <div className="bg-secondary/50 p-6 rounded-2xl">
                    <h5 className="font-bold text-lg mb-3">1. Talented Liberian Youths in Entertainment</h5>
                    <ul className="space-y-2 text-sm">
                      <li><strong>Weyetta Rosemarie Mckeever (Sassy MC)</strong> - CEO of Xcellence Media, multi-award winning host</li>
                      <li><strong>Future D. Doe</strong> - Innovative entrepreneur</li>
                      <li><strong>Malcolm Li Smith</strong> - Contemporary poet and spoken word artist</li>
                      <li><strong>Tan Tan Boakai</strong> - Award-winning recording artist</li>
                      <li><strong>Mariama Tuzee Toure</strong> - Founder of T's Twist organic beverages</li>
                      <li><strong>Wally Alicia Loveland (De Licia)</strong> - Digital content creator & DJ</li>
                      <li><strong>Duke Blaq</strong> - Hit-making music producer</li>
                      <li><strong>Steta Tweet Jah</strong> - Artist manager and event planner</li>
                      <li><strong>Gladys Gorwor Kota</strong> - Inspiring visually impaired artist</li>
                      <li><strong>Jonatha Lee Pratt (Jzyno)</strong> - Chart-topping singer/songwriter</li>
                      <li><strong>Dat Way Ezzy</strong> - Musician and artist</li>
                      <li><strong>Ertamar Thompson</strong> - Award-winning actress and digital marketer</li>
                    </ul>
                    <p className="text-xs mt-3 italic text-muted-foreground">Presented by Hon. J. Byrant McGill, Ministry of Youths and Sports.</p>
                  </div>

                  <div className="bg-secondary/50 p-6 rounded-2xl">
                    <h5 className="font-bold text-lg mb-3">2. Talented Youths in Entertainment in West Africa</h5>
                    <ul className="space-y-2 text-sm">
                      <li><strong>Mr. Throne Walltam Griffin Jnr (D.J. Dollar)</strong> - World-class DJ from Senegal</li>
                      <li><strong>Michael Kanessie (Tripple Hardest)</strong> - Sierra Leonean singer and producer</li>
                      <li><strong>Lady Quincy K Prinnce</strong> - Gambian Reggae/Dancehall artist</li>
                      <li><strong>Maya Blu</strong> - Ghanaian Afrobeat artist</li>
                      <li><strong>Charles Chibueze Chukwu (Crayon)</strong> - Nigerian singer and songwriter</li>
                      <li><strong>Desmond Kwesi Blackmore (D Black)</strong> - Ghanaian Afrobeat mogul</li>
                    </ul>
                    <p className="text-xs mt-3 italic text-muted-foreground">Presented by Hon. J. Byrant McGill and Hon. Kuta Ronell Gbakolay.</p>
                    
                    <h5 className="font-bold text-lg mb-2 mt-6">3. Promoters of Youths Empowerment in West Africa</h5>
                    <p className="text-sm">Recognizing key figures collaborating with governments and NGOs to drive investment, job creation, and poverty reduction.</p>
                  </div>
                </div>

                <div className="mt-10 flex">
                  <a href={pawaProgramPdf} download className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 font-semibold text-gold-foreground hover:bg-gold/90 transition-colors shadow-sm">
                    <Download className="h-5 w-5" />
                    Download Souvenir Program
                  </a>
                </div>
              </div>

              {/* 2024 Awardees Gallery */}
              <div className="mt-16 pt-8 border-t border-border">
                <h4 className="font-display text-2xl mb-6 text-primary">Meet Our 2024 Awardees</h4>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                  {[
                    { img: awErtamar, name: "Ertamar" },
                    { img: awFuture, name: "Future" },
                    { img: awJzyno, name: "Jzyno" },
                    { img: awMal, name: "Malcolm" },
                    { img: awSteta, name: "Steta" }
                  ].map((aw, i) => (
                    <div key={i} className="rounded-2xl overflow-hidden shadow-md bg-secondary/30 flex flex-col items-center justify-center border border-border/50">
                      <img src={aw.img} alt={`Awardee ${aw.name}`} className="w-full h-auto object-contain hover:scale-105 transition-transform duration-500" loading="lazy" />
                    </div>
                  ))}
                </div>
              </div>

              {/* 2024 Event Highlights Gallery */}
              <div className="mt-16">
                <h4 className="font-display text-2xl mb-6 text-primary">Event Highlights</h4>
                <div className="hidden md:flex flex-col gap-6">
                  <div className="grid grid-cols-5 gap-4">
                    {[ev2024_1, ev2024_2, ev2024_3, ev2024_4, ev2024_5].map((img, i) => (
                      <div key={`p-${i}`} className="rounded-xl overflow-hidden shadow-sm flex flex-col justify-end">
                        <img src={img} alt={`2024 Awards Portrait ${i + 1}`} className="w-full h-auto object-contain hover:scale-105 transition-transform duration-500" loading="lazy" />
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    {[ev2024_6, ev2024_7, ev2024_8, ev2024_9, ev2024_10, ev2024_11].map((img, i) => (
                      <div key={`l-${i}`} className="rounded-xl overflow-hidden shadow-sm flex flex-col justify-end">
                        <img src={img} alt={`2024 Awards Landscape ${i + 1}`} className="w-full h-auto object-contain hover:scale-105 transition-transform duration-500" loading="lazy" />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="block md:hidden">
                  <EventGalleryMarquee images={[ev2024_1, ev2024_2, ev2024_3, ev2024_4, ev2024_5, ev2024_6, ev2024_7, ev2024_8, ev2024_9, ev2024_10, ev2024_11]} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2012 Event */}
      <section className="py-16">
        <div className="container-pa">
          <div className="bg-card rounded-3xl border border-border overflow-hidden shadow-sm">
            <div className="p-8 lg:p-12">
              <div className="text-sm font-semibold text-gold uppercase tracking-wider mb-2">November 22, 2012 • Uyo, Akwa Ibom, Nigeria</div>
              <h3 className="text-3xl md:text-4xl font-display text-primary">African Fashion Competition and Awards 2012</h3>
              
              <div className="mt-8 prose prose-lg prose-p:text-muted-foreground max-w-none">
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
                      <li><strong>Categories:</strong> Traditional African Wear, Contemporary Afro-Fusion, Accessories & Beadwork, Young Designer of the Year.</li>
                      <li><strong>Awards:</strong> $5,000 cash prizes, sewing equipment, scholarships, and international exhibition slots.</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-primary/5 p-6 rounded-2xl mt-8">
                  <h4 className="text-primary font-bold">Impact & Legacy</h4>
                  <p className="text-sm text-muted-foreground mt-2">
                    The event provided visibility for over 40 emerging designers, with 3 winners securing export contracts for their collections. It established PAWP's footprint in creative industry advocacy, leading to subsequent partnerships with trade ministries and cultural institutions to mainstream fashion as a tool for youth and women empowerment.
                  </p>
                </div>
              </div>

              {/* 2012 Event Gallery */}
              <div className="mt-16">
                <h4 className="font-display text-2xl mb-6 text-primary">Event Gallery</h4>
                <div className="hidden md:flex flex-col gap-6">
                  <div className="grid grid-cols-5 gap-4">
                    {[aw2012_1, aw2012_2, aw2012_4, aw2012_6, aw2012_9, aw2012_10, aw2012_11, aw2012_13, aw2012_16, aw2012_17].map((img, i) => (
                      <div key={`p-${i}`} className="rounded-xl overflow-hidden shadow-sm flex flex-col justify-end">
                        <img src={img} alt={`2012 Fashion Awards Portrait ${i + 1}`} className="w-full h-auto object-contain hover:scale-105 transition-transform duration-500" loading="lazy" />
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    {[aw2012_3, aw2012_5, aw2012_7, aw2012_8, aw2012_12, aw2012_14, aw2012_15].map((img, i) => (
                      <div key={`l-${i}`} className="rounded-xl overflow-hidden shadow-sm flex flex-col justify-end">
                        <img src={img} alt={`2012 Fashion Awards Landscape ${i + 1}`} className="w-full h-auto object-contain hover:scale-105 transition-transform duration-500" loading="lazy" />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="block md:hidden">
                  <EventGalleryMarquee images={[aw2012_1, aw2012_2, aw2012_3, aw2012_4, aw2012_5, aw2012_6, aw2012_7, aw2012_8, aw2012_9, aw2012_10, aw2012_11, aw2012_12, aw2012_13, aw2012_14, aw2012_15, aw2012_16, aw2012_17]} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2009 Event */}
      <section className="py-16">
        <div className="container-pa">
          <div className="bg-card rounded-3xl border border-border overflow-hidden shadow-sm">
            <div className="p-8 lg:p-12">
              <div className="text-sm font-semibold text-gold uppercase tracking-wider mb-2">2009 • Sandton Convention Centre, Sandton, South Africa</div>
              <h3 className="text-3xl md:text-4xl font-display text-primary">Pan African Women Conference 2009</h3>
              
              <div className="mt-8 prose prose-lg prose-p:text-muted-foreground max-w-none">
                <p>
                  <strong>Background:</strong> The <em>Pan African Women Conference 2009</em> was convened by Pan African Women Projects at the Sandton Convention Centre, Johannesburg, as a landmark gathering of African women leaders, policymakers, civil society actors, and development partners.
                </p>
                
                <h4 className="text-lg font-bold text-primary mt-6">Theme</h4>
                <p className="text-muted-foreground italic text-lg">"African Women: Repositioning for Leadership, Peace and Development"</p>

                <h4 className="text-lg font-bold text-primary mt-6">Objectives</h4>
                <p className="text-muted-foreground text-sm">Unite African women from the 54 nations and the diaspora to set a common agenda for gender equality:</p>
                <ol className="list-decimal pl-5 text-muted-foreground text-sm space-y-1">
                  <li>Advance women's political participation</li>
                  <li>Leadership in governance and peacebuilding</li>
                  <li>Address key challenges affecting women: poverty, HIV/AIDS, conflict, and economic exclusion</li>
                  <li>Build a continental network for advocacy, mentorship, and resource mobilization</li>
                </ol>

                <h4 className="text-lg font-bold text-primary mt-6">Key Highlights</h4>
                <ul className="list-disc pl-5 text-muted-foreground text-sm space-y-1">
                  <li><strong>Attendance:</strong> Over 800 delegates including ministers, parliamentarians, traditional leaders, entrepreneurs, and grassroots organizers from across Africa and the diaspora</li>
                  <li><strong>High-Level Panels:</strong> Discussions on women in elected office, peace and security, trade, and health</li>
                  <li><strong>Presentation:</strong> 1st Blueprint of PAN AFRICAN WOMEN TRUST FUND AND BANK</li>
                </ul>

                <h4 className="text-lg font-bold text-primary mt-6">Resolutions Adopted</h4>
                <p className="text-muted-foreground text-sm">The <em>Sandton Declaration on African Women's Leadership</em> calling for 50/50 gender representation and stronger legal frameworks.</p>

                <h4 className="text-lg font-bold text-primary mt-6">Side Events</h4>
                <p className="text-muted-foreground text-sm">Exhibition of women-led enterprises, youth intergenerational dialogue, and skills workshops.</p>

                <h4 className="text-lg font-bold text-primary mt-6">Notable Guests</h4>
                <p className="text-muted-foreground text-sm">
                  Her Excellency, Dr Mrs Joyce Banda (Vice President of Malawi, Special Guest of Honour/ Keynote Speaker), Madam Khadidja Hamdi (First Lady of Sahrawi Arab Democratic Republic), Dr Erieka Bernard (Founder and Head of Mission of the (AU) African Diaspora Forum), Hon Marlene Mungunda (Minister of Gender, Equality and Child Welfare Namibia), Madam Beatrice Wabudeya (Hon Minister For the Presidency, Uganda), Madam Patricia Kaliati (Hon Minister of Women Affairs &amp; Social Development, Malawi), Madam Pauline Taleen (former Deputy Governor Plateau State, Nigeria), representatives of the First Lady of Burkina Faso Madam Chantal Compaore, representative of the First Lady of Egypt Her Excellency Suzanne Mubarak, AU officials, members of the diplomatic core, UN Women representatives, and leading African women in business and politics from many nations in Africa.
                </p>

                <div className="bg-primary/5 p-6 rounded-2xl mt-8">
                  <h4 className="text-primary font-bold">Impact</h4>
                  <p className="text-sm text-muted-foreground mt-2">
                    The 2009 conference strengthened PAWP's continental presence and laid the foundation for subsequent advocacy on electoral participation, peace mediation, and economic empowerment. It produced a network of women leaders who became partners in PAWP's election observation and democracy programmes.
                  </p>
                  
                  <h4 className="text-primary font-bold mt-4">Legacy</h4>
                  <p className="text-sm text-muted-foreground mt-2">
                    The Sandton Conference marked PAWP's emergence as a key convener of African women's voices, positioning the organization for future high-level engagements on democracy, governance, and sustainable development.
                  </p>
                </div>
              </div>

              {/* 2009 Event Gallery */}
              <div className="mt-12">
                <h4 className="font-display text-xl mb-4 text-primary">Event Picture</h4>
                <div className="rounded-xl overflow-hidden shadow-sm">
                  <img src={aw2009} alt="Pan African Women Conference 2009" className="w-full h-auto object-contain" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EventCarousel />
    </>
  );
}
