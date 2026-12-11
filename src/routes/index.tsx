import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Heart, GraduationCap, Stethoscope, Vote, Building2, Globe } from "lucide-react";
import { MediaScrollTicker } from "@/components/MediaScrollTicker";
import slider1 from "@/assets/slider1.jpeg";
import img12 from "@/assets/12.jpeg";
import slider2 from "@/assets/slider2.jpeg";
import slider3 from "@/assets/slider3.jpeg";
import slider4 from "@/assets/slider 4.jpeg";
import slider5 from "@/assets/slider 5.jpeg";
import slider6 from "@/assets/slider 6.jpeg";
import slider7 from "@/assets/slider 7.jpeg";
import slider8 from "@/assets/slider 8.jpeg";
import slide4 from "@/assets/4.jpeg";
import slide7 from "@/assets/7.jpeg";
import match5 from "@/assets/Match 5.jpeg";
import match7 from "@/assets/Match 7.jpeg";
import owerri1 from "@/assets/owerri1.jpeg";
import oyo9 from "@/assets/Oyo 9.jpeg";
import wk4 from "@/assets/Workshop4.jpeg";
import wk5 from "@/assets/workshop5.jpeg";
import wk7 from "@/assets/workshop7.jpeg";
import wk8 from "@/assets/workshop8.jpeg";
import wk18 from "@/assets/workshop18.jpeg";
import wk1 from "@/assets/workshop1.jpeg";
import education1 from "@/assets/education 1.jpg";
import maize1 from "@/assets/Maize Mill.png";
import healthcare from "@/assets/healthcare.jpg";
import continentalReach from "@/assets/Continental Reach.jpg";
import maternityCenter2 from "@/assets/maternity Center2.jpeg";
import africaMap from "@/assets/Pan African.png";
import { OrgansSection } from "@/components/organs-section";
import { EventCarousel } from "@/components/event-carousel";
import { getEventsPageContent } from "@/lib/api/events-page.functions";
import { AS_SEEN_ON, WOMEN_VOTERS_PHOTOS } from "@/lib/news";

export const Route = createFileRoute("/")({
  loader: () => getEventsPageContent(),
  head: () => ({
    meta: [
      { title: "Pan African Women Projects — Empowering Africa" },
      { name: "description", content: "A continental humanitarian and developmental movement of African women empowering communities across all 54 nations." },
    ],
  }),
  component: HomePage,
});

type Slide = { image: string; eyebrow: string; title: string; text: string; cta?: { label: string; to: string } };

const SLIDES: Slide[] = [
  {
    image: WOMEN_VOTERS_PHOTOS.groupOnStage,
    eyebrow: "Nigeria 2027 · Our Voice, Our Vote, Our Future",
    title: "20 Million Women\nVoters Drive.",
    text: "Mobilising, educating and empowering 20 million Nigerian women to collect their PVCs and vote in the 2027 General Elections.",
    cta: { label: "Read the Story", to: "/news/20-million-women-voters-drive" },
  },
  {
    image: wk7,
    eyebrow: "Education & Awareness",
    title: "Pan African Women\nProjects",
    text: "A continental movement of women rewriting Africa's future through education, health, advocacy and sustainable development.",
  },
  {
    image: slide4,
    eyebrow: "Community Action",
    title: "Driving Change\nAcross the Continent.",
    text: "Our dedicated network of women mobilizing for social and political progress.",
  },
  {
    image: slider1,
    eyebrow: "Pan African Women Projects",
    title: "Empowering African Women.\nTransforming Communities.",
    text: "A continental movement of women rewriting Africa's future through education, health, advocacy and sustainable development.",
  },
  {
    image: wk4,
    eyebrow: "Capacity Building",
    title: "Empowering Through\nWorkshops.",
    text: "Training and skills development for women leaders.",
  },
  {
    image: slider2,
    eyebrow: "Investment & Enterprise",
    title: "Capital in the hands of\nAfrican women.",
    text: "Cooperatives, microfinance and the Pan African Women Development Bank — financial inclusion at continental scale.",
  },
  {
    image: match5,
    eyebrow: "Peace & Advocacy",
    title: "Promoting Peaceful\nElections.",
    text: "Marching for peace and observing elections to safeguard democracy across Africa.",
  },
  {
    image: slider3,
    eyebrow: "Grants & Empowerment",
    title: "Empowering Women\nThrough Grants.",
    text: "Providing financial support, enterprise funding, and recognizing outstanding contributions to community development.",
  },
  {
    image: owerri1,
    eyebrow: "Grassroots Sensitization",
    title: "Mobilizing for\nthe Future.",
    text: "Empowering women to take charge of their civic responsibilities.",
  },
  {
    image: slider4,
    eyebrow: "Awards & Recognition",
    title: "Recognizing Excellence\nAcross Africa.",
    text: "Honoring the remarkable achievements of women and youth driving positive change in their communities.",
  },
  {
    image: wk5,
    eyebrow: "Grassroots Engagement",
    title: "Community-Led\nInitiatives.",
    text: "Facilitating dialogue and collaborative problem-solving.",
  },
  {
    image: slider5,
    eyebrow: "Observation Missions",
    title: "Safeguarding Democracy\nin Africa.",
    text: "Deploying observer missions to ensure free, fair, and transparent democratic processes across the continent.",
  },
  {
    image: slide7,
    eyebrow: "Community Action",
    title: "Empowering Local\nCommunities.",
    text: "Engaging at the grassroots to ensure every woman's voice is heard.",
  },
  {
    image: slider6,
    eyebrow: "Youth Empowerment",
    title: "Equipping the next\ngeneration of leaders.",
    text: "Mentorship, vocational training, and capacity building for Africa's future innovators.",
  },
  {
    image: match7,
    eyebrow: "Peace & Advocacy",
    title: "Safeguarding\nDemocracy.",
    text: "Ensuring peaceful electoral transitions through active observation.",
  },
  {
    image: maize1,
    eyebrow: "Agriculture",
    title: "Sustainable farming,\nfood security.",
    text: "Supporting rural women farmers with modern tools, seeds, and direct market access.",
  },
  {
    image: oyo9,
    eyebrow: "Market Outreach",
    title: "Taking the Message\nto the Streets.",
    text: "Partnering with market women and local traders to drive civic participation.",
  },
  {
    image: slider8,
    eyebrow: "Continental Unity",
    title: "One People. One Vision.\nOne Goal.",
    text: "Uniting all 54 African nations and the Diaspora in a shared mission of peace and prosperity.",
  },
  {
    image: wk8,
    eyebrow: "Strategic Planning",
    title: "Charting the Course\nfor Change.",
    text: "Bringing stakeholders together to build actionable roadmaps.",
  },
  {
    image: wk18,
    eyebrow: "Networking & Growth",
    title: "Building Strong\nAlliances.",
    text: "Fostering solidarity and mutual support across regions.",
  },
];

function HomePage() {
  const eventsPage = Route.useLoaderData();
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

        <div className="relative z-10 container-pa flex min-h-[100svh] flex-col justify-end pb-40 md:pb-24 pt-32">
          <div key={slide} className="reveal max-w-4xl text-white">
            <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-display leading-[0.95] text-balance whitespace-pre-line">
              {current.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg md:text-xl text-white/85 text-pretty hidden md:block">{current.text}</p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link to={current.cta?.to ?? "/about"} className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-gold-foreground hover:bg-white transition-colors">
                {current.cta?.label ?? "Discover Our Mission"}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/projects" className="hidden md:inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 backdrop-blur px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/15">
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
                  className="py-4 -my-4 cursor-pointer"
                >
                  <div className={`h-1 rounded-full transition-all ${i === slide ? "w-16 bg-gold" : "w-8 bg-white/30 hover:bg-white/50"}`} />
                </button>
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

      {/* FEATURED: 20 MILLION WOMEN VOTERS DRIVE */}
      <section className="bg-primary text-white">
        <div className="container-pa grid gap-10 py-16 md:py-20 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-green-pa px-3 py-1 text-xs font-bold uppercase tracking-widest">Featured News</span>
              <span className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Nigeria 2027 General Elections</span>
            </div>
            <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-display leading-[1.02] text-balance">
              20 Million Women Voters Drive <span className="italic text-gold">launched in Abuja.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-lg text-white/80">
              Our nationwide campaign to get 20 million Nigerian women to collect their PVCs and vote — across all 36 states, the FCT,
              774 LGAs and over 8,800 wards, from November 2026 to February 2027.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-3 gap-y-1 text-sm text-white/60">
              <span className="uppercase tracking-widest text-xs font-semibold text-white/50 mr-1 self-center">As seen on</span>
              {AS_SEEN_ON.map((o, i) => (
                <span key={o}>{o}{i < AS_SEEN_ON.length - 1 ? " ·" : ""}</span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/news/20-million-women-voters-drive" className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-gold-foreground hover:bg-white transition-colors">
                Read the full story <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a href="/news/20-million-women-voters-drive#media" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold hover:bg-white/15">
                Watch the TV coverage
              </a>
            </div>
          </div>
          <Link to="/news/20-million-women-voters-drive" className="lg:col-span-5 grid grid-cols-2 gap-3">
            <img src={WOMEN_VOTERS_PHOTOS.stageAddress} alt="" className="col-span-2 aspect-[16/10] w-full rounded-2xl object-cover" loading="lazy" />
            <img src={WOMEN_VOTERS_PHOTOS.capsAudience} alt="" className="aspect-[4/3] w-full rounded-2xl object-cover" loading="lazy" />
            <img src={WOMEN_VOTERS_PHOTOS.pvcBanner} alt="" className="aspect-[4/3] w-full rounded-2xl object-cover" loading="lazy" />
          </Link>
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
              "To build developmental projects, mobilize, empower, and position African women as central leaders in achieving sustainable and inclusive governance."
            </p>
          </div>
        </div>
      </section>

      {/* AFRICA IMPACT MAP */}
      <section className="bg-primary text-white py-24 overflow-hidden relative">
        <div className="container-pa grid lg:grid-cols-2 gap-16 items-center">
          <div className="max-w-xl">
            <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Our Continental Reach</div>
            <h2 className="mt-4 text-4xl md:text-6xl font-display leading-[1.1] text-balance">
              From Abuja <br /><span className="italic text-gold">to Cairo.</span>
            </h2>
            <p className="mt-6 text-lg text-white/80 leading-relaxed">
              Our projects, ambassadors and observation missions light up across all 54 African nations as the movement grows.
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
          <div className="flex flex-col gap-12">
            <img src={africaMap} alt="Africa Flags Map" className="w-full h-auto rounded-2xl shadow-2xl border border-white/10" />
          </div>
        </div>
      </section>

      <OrgansSection />

      {/* OBSERVATION MISSION */}
      <section className="bg-secondary py-24 md:py-32">
        <div className="container-pa grid gap-12 lg:grid-cols-2 items-center">
          <div className="relative rounded-[2rem] overflow-hidden group">
            <img src={img12} alt="Election Observation Mission" className="w-full h-[520px] object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" width={1600} height={1024} />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent mix-blend-multiply" />
            <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
              <div className="flex items-center gap-4 text-white">
                <div className="bg-gold p-3 rounded-full">
                  <Vote className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-lg">Active Missions</div>
                  <div className="text-sm text-white/80">Deploying across major African elections</div>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:pl-8">
            <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Observation Mission</div>
            <h2 className="mt-4 text-4xl md:text-5xl font-display leading-tight text-balance">
              Safeguarding democracy <span className="italic text-primary">across Africa.</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Independent election observation, advocacy and reporting — driven by women, for credible, peaceful and inclusive African elections.
            </p>
            <div className="mt-8 space-y-5">
              {[
                { title: "Independent Reporting", text: "Providing unbiased and accurate accounts of electoral processes." },
                { title: "Women-Driven Advocacy", text: "Ensuring the voices and rights of women are upheld during elections." },
                { title: "Peaceful Transitions", text: "Promoting credible and inclusive environments for democratic growth." },
              ].map((feature, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1 bg-primary/10 p-2 rounded-full h-fit">
                    <ArrowRight className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{feature.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/observation" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-primary link-underline">
              Learn about our missions <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <div className="mt-20">
          <MediaScrollTicker />
        </div>
      </section>

      {/* SENSITIZATION HIGHLIGHTS */}
      <section className="py-24 md:py-32 bg-white">
        <div className="container-pa">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-2xl">
              <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Observation Highlights</div>
              <h2 className="mt-4 text-4xl md:text-5xl font-display text-balance">Sensitization & Field Operations</h2>
            </div>
            <Link to="/observation" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors shrink-0">
              See More Missions <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Video Item */}
            <div className="group rounded-2xl overflow-hidden bg-card border border-border flex flex-col shadow-sm hover:shadow-md transition-shadow">
              <div className="aspect-video w-full bg-muted relative">
                <iframe 
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube.com/embed/GdtYTcQ2NUc" 
                  title="PAWP Takes Campaign On PVC Collection To Nassarawa"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="text-xs font-semibold text-primary mb-2 uppercase tracking-wider">Video Campaign</div>
                <h3 className="text-xl font-bold mb-2 line-clamp-2">PAWP Takes Campaign On PVC Collection To Nassarawa</h3>
                <p className="text-muted-foreground text-sm flex-1">Watch our on-the-ground efforts driving PVC collection and voter sensitization in Nassarawa State.</p>
              </div>
            </div>

            {/* Malawi Event */}
            <div className="group rounded-2xl overflow-hidden bg-card border border-border flex flex-col shadow-sm hover:shadow-md transition-shadow">
              <div className="relative h-48 sm:aspect-video overflow-hidden bg-muted">
                <img src={wk1} alt="Malawi Workshop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="text-xs font-semibold text-gold mb-2 uppercase tracking-wider">Sensitization Workshop</div>
                <h3 className="text-xl font-bold mb-2">Sensitization Workshop in Lilongwe, Malawi</h3>
                <p className="text-muted-foreground text-sm flex-1">In collaboration with the Malawi Electoral Commission, educating women leaders for peaceful electoral participation.</p>
              </div>
            </div>

            {/* Owerri Event */}
            <div className="group rounded-2xl overflow-hidden bg-card border border-border flex flex-col shadow-sm hover:shadow-md transition-shadow">
              <div className="relative h-48 sm:aspect-video overflow-hidden bg-muted">
                <img src={owerri1} alt="Owerri Sensitization" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="text-xs font-semibold text-gold mb-2 uppercase tracking-wider">Sensitization Drive</div>
                <h3 className="text-xl font-bold mb-2">Sensitization Drive at World Bank Market, Owerri</h3>
                <p className="text-muted-foreground text-sm flex-1">Massive voter education and PVC collection drive ahead of the 2023 Nigerian General Elections.</p>
              </div>
            </div>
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
              { i: GraduationCap, title: "Education", text: "Schools, scholarships and adult literacy for rural women.", img: education1 },
              { i: Stethoscope, title: "Health", text: "Maternity centers, outreach and preventive campaigns.", img: healthcare },
              { i: Heart, title: "Empowerment", text: "Cooperatives, enterprise funding and skills acquisition.", img: slider4 },
              { i: Vote, title: "Advocacy", text: "Anti-FGM, anti-trafficking and women's representation.", img: slider5 },
              { i: Building2, title: "Model Homes", text: "Orphanages, elder care and rehabilitation centers.", img: maternityCenter2 },
              { i: Globe, title: "Continental Reach", text: "Six regional offices spanning every corner of Africa.", img: continentalReach },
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

      <EventCarousel content={eventsPage.carousel} />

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
