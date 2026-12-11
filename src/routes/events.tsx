import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import democracy from "@/assets/democracy.jpg";
import eventHeader from "@/assets/Event Header.jpeg";
import { EventCarousel } from "@/components/event-carousel";
import { EventCard } from "@/components/EventCard";
import newEvent2026 from "@/assets/Pan African Event 2026.jpg.jpeg";
import { MapPin, Calendar, Image as ImageIcon, ArrowRight } from "lucide-react";
import { getPublicEvents } from "@/lib/api/events.functions";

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


type PublicEvent = NonNullable<Awaited<ReturnType<typeof getPublicEvents>>["featured"]>;

const SITE = "https://www.panafricanwomenprojects.org";

export const Route = createFileRoute("/events")({
  loader: () => getPublicEvents(),
  head: ({ loaderData }) => {
    const featured = loaderData?.featured;
    const title = featured ? `${featured.title} — Events | PAWP` : "Events — The Voice of Democracy | PAWP";
    const description = featured
      ? featured.summary || `Join ${featured.title}${featured.location ? ` in ${featured.location}` : ""} — a Pan African Women Projects event.`
      : "Join 'The Voice of Democracy' — PAWP's flagship civic engagement event championing women's voices in African democracy.";
    const image = featured?.coverImage || eventHeader;
    const jsonLd = (loaderData?.upcoming ?? []).map((e) => ({
      "@context": "https://schema.org",
      "@type": "Event",
      name: e.title,
      description: e.summary || undefined,
      startDate: e.startsAt,
      endDate: e.endsAt ?? undefined,
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: e.location ? { "@type": "Place", name: e.location, address: e.location } : undefined,
      image: e.coverImage ? [e.coverImage] : undefined,
      url: `${SITE}/events#${e.slug}`,
      organizer: { "@type": "Organization", name: "Pan African Women Projects", url: SITE },
      ...(e.registrationUrl ? { offers: { "@type": "Offer", url: e.registrationUrl, availability: "https://schema.org/InStock" } } : {}),
    }));
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:image", content: image },
        { property: "og:url", content: `${SITE}/events` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `${SITE}/events` }],
      scripts: jsonLd.length ? [{ type: "application/ld+json", children: JSON.stringify(jsonLd.length === 1 ? jsonLd[0] : jsonLd) }] : [],
    };
  },
  component: EventsPage,
});

// Dates are shown in West Africa Time so server and browser render the same text.
const TZ = "Africa/Lagos";
function formatEventDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: TZ });
}
function formatEventTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: TZ }) + " WAT";
}
function formatEventRange(e: PublicEvent) {
  const start = formatEventDate(e.startsAt);
  const end = e.endsAt ? formatEventDate(e.endsAt) : start;
  return end === start ? start : `${start} – ${end}`;
}

/** Counts down to target. Renders "--" until mounted, so SSR and hydration match. */
function useCountdown(target: Date | null) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  if (!target) return null;
  if (now === null) return { done: false, d: "--", h: "--", m: "--", s: "--" };
  const diff = Math.max(0, target.getTime() - now);
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    done: diff === 0,
    d: pad(Math.floor(diff / 86400000)),
    h: pad(Math.floor((diff / 3600000) % 24)),
    m: pad(Math.floor((diff / 60000) % 60)),
    s: pad(Math.floor((diff / 1000) % 60)),
  };
}

function toCardEvent(e: PublicEvent) {
  return {
    id: e.slug,
    title: e.title,
    date: formatEventRange(e),
    location: e.location,
    theme: e.theme,
    preview: e.summary,
    content: e.contentHtml ? <div className="post-content" dangerouslySetInnerHTML={{ __html: e.contentHtml }} /> : null,
    gallery: [
      ...(e.coverImage ? [{ url: e.coverImage, alt: e.coverImageAlt }] : []),
      ...e.gallery,
    ],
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
  const { featured, upcoming, past } = Route.useLoaderData();
  const others = upcoming.filter((e) => e.id !== featured?.id);
  const countdown = useCountdown(featured ? new Date(featured.startsAt) : null);
  const showCountdown = countdown && !countdown.done;

  return (
    <>
      <section className="relative pt-40 pb-32 text-white overflow-hidden">
        <img src={featured?.coverImage || eventHeader} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/70 to-primary" />
        <div className="container-pa relative">
          {featured ? (
            <>
              <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Upcoming Event</div>
              <h1 className="mt-4 text-4xl md:text-7xl font-display leading-[0.95] max-w-5xl text-balance">{featured.title}</h1>
              {featured.theme && <p className="mt-5 text-xl md:text-2xl italic text-gold/90 max-w-3xl">“{featured.theme}”</p>}
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-white/85">
                <span className="inline-flex items-center gap-2"><Calendar className="h-5 w-5 text-gold" /> {formatEventRange(featured)} · {formatEventTime(featured.startsAt)}</span>
                {featured.location && <span className="inline-flex items-center gap-2"><MapPin className="h-5 w-5 text-gold" /> {featured.location}</span>}
              </div>
            </>
          ) : (
            <>
              <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Events</div>
              <h1 className="mt-4 text-5xl md:text-8xl font-display leading-[0.95] max-w-5xl text-balance">
                The Voice of <span className="italic text-gold">Democracy.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-xl text-white/85">
                A continental gathering on women's leadership, electoral integrity and civic empowerment across Africa.
              </p>
            </>
          )}

          {showCountdown && (
            <div className="mt-12 grid grid-cols-4 gap-3 max-w-xl">
              {[
                { v: countdown.d, l: "Days" },
                { v: countdown.h, l: "Hours" },
                { v: countdown.m, l: "Min" },
                { v: countdown.s, l: "Sec" },
              ].map((x) => (
                <div key={x.l} className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur p-4 text-center">
                  <div className="text-3xl md:text-5xl font-display text-gold tabular-nums">{x.v}</div>
                  <div className="mt-1 text-[10px] uppercase tracking-widest text-white/70">{x.l}</div>
                </div>
              ))}
            </div>
          )}

          {featured?.registrationUrl && (
            <a href={featured.registrationUrl} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 font-semibold text-gold-foreground hover:bg-gold/90 transition-colors shadow-lg">
              Register to attend <ArrowRight className="h-5 w-5" />
            </a>
          )}
        </div>
      </section>

      {/* Featured Upcoming Event */}
      <section id={featured?.slug} className="py-20 bg-white scroll-mt-24">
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
            {featured ? (
              <>
                {featured.coverImage && (
                  <div className="rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                    <img src={featured.coverImage} alt={featured.coverImageAlt || featured.title} className="w-full h-auto object-contain" />
                  </div>
                )}
                {featured.summary && <p className="mt-10 text-xl text-muted-foreground text-center max-w-3xl mx-auto">{featured.summary}</p>}
                {featured.contentHtml && (
                  <div className="post-content mt-10 text-lg" dangerouslySetInnerHTML={{ __html: featured.contentHtml }} />
                )}
                {featured.gallery.length > 0 && (
                  <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4">
                    {featured.gallery.map((g, i) => (
                      <img key={i} src={g.url} alt={g.alt || `${featured.title} photo ${i + 1}`} className="aspect-square w-full rounded-xl object-cover shadow-sm" loading="lazy" />
                    ))}
                  </div>
                )}
                {featured.registrationUrl && (
                  <div className="mt-10 text-center">
                    <a href={featured.registrationUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
                      Register to attend <ArrowRight className="h-5 w-5" />
                    </a>
                  </div>
                )}
              </>
            ) : (
              <div className="rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                <img src={newEvent2026} alt="Pan African Event 2026" className="w-full h-auto object-contain" />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* More upcoming events */}
      {others.length > 0 && (
        <section className="py-20 bg-white border-t border-border">
          <div className="container-pa">
            <h2 className="text-4xl font-display text-primary text-center mb-12">More Upcoming Events</h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
              {others.map((e) => (
                <article key={e.id} id={e.slug} className="scroll-mt-28 rounded-3xl border border-border bg-card overflow-hidden shadow-sm flex flex-col">
                  {e.coverImage && <img src={e.coverImage} alt={e.coverImageAlt || e.title} className="aspect-[4/3] w-full object-cover" loading="lazy" />}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-gold uppercase tracking-wider">
                      <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {formatEventRange(e)}</span>
                      {e.location && <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {e.location}</span>}
                    </div>
                    <h3 className="mt-3 text-2xl font-display text-primary">{e.title}</h3>
                    {e.theme && <p className="mt-1 italic text-muted-foreground">“{e.theme}”</p>}
                    {e.summary && <p className="mt-3 text-muted-foreground">{e.summary}</p>}
                    {e.registrationUrl && (
                      <a href={e.registrationUrl} target="_blank" rel="noopener noreferrer" className="mt-auto pt-6 inline-flex items-center gap-2 font-semibold text-primary hover:text-gold">
                        Register to attend <ArrowRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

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
            {[...past.map(toCardEvent), ...EVENTS_DATA].map((event, index) => (
              <EventCard key={event.id} event={event} index={index} />
            ))}
          </div>
        </div>
      </section>

      <EventCarousel />
    </>
  );
}
