import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  MapPin,
  Users,
  Megaphone,
  Tv,
  Shirt,
  Smartphone,
  MessagesSquare,
  ShoppingBag,
  Music,
  IdCard,
  Handshake,
  Radio,
  PlayCircle,
  ExternalLink,
  CheckCircle2,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  AS_SEEN_ON,
  WOMEN_VOTERS_GALLERY,
  WOMEN_VOTERS_MEDIA,
  WOMEN_VOTERS_PHOTOS,
  WOMEN_VOTERS_SPEAKERS,
  type MediaItem,
} from "@/lib/news";

export const Route = createFileRoute("/news/20-million-women-voters-drive")({
  head: () => ({
    meta: [
      { title: "20 Million Women Voters Drive — Nigeria 2027 | Pan African Women Projects" },
      {
        name: "description",
        content:
          "Pan African Women Projects unveils the ‘20 Million Women Voters Drive’ to mobilise, educate and empower 20 million Nigerian women to collect their PVCs and vote in the 2027 General Elections.",
      },
      { property: "og:title", content: "20 Million Women Voters Drive — Our Voice, Our Vote, Our Future" },
      {
        property: "og:description",
        content: "A nationwide campaign across 36 states, the FCT, 774 LGAs and 8,800+ wards, November 2026 – February 2027.",
      },
      { property: "og:image", content: WOMEN_VOTERS_PHOTOS.groupOnStage },
      { property: "og:type", content: "article" },
    ],
  }),
  component: WomenVotersDrivePage,
});

const STATS = [
  { v: "20M", l: "Women voters targeted" },
  { v: "36 + FCT", l: "States covered" },
  { v: "774", l: "Local Government Areas" },
  { v: "8,800+", l: "Wards reached" },
];

const OBJECTIVES = [
  "Mobilise 20 million women to collect their Permanent Voter Cards (PVCs) nationwide.",
  "Increase awareness of civic rights, the voting process and the participation of women.",
  "Promote gender-inclusive political engagement and leadership.",
  "Foster collaboration between government, civil society and communities.",
];

const ZONES = ["North West", "North East", "North Central", "South West", "South East", "South South"];

const ACTIVITIES = [
  { icon: Handshake, title: "Stakeholder engagement", text: "Consultations with traditional rulers, market women leaders and faith leaders." },
  { icon: Users, title: "Campaign & outreach drives", text: "Grassroots drives in all 774 LGAs and over 8,800 wards." },
  { icon: Tv, title: "Publicity & media", text: "Sustained coverage on television, radio and in newspapers." },
  { icon: Shirt, title: "Branding & visibility", text: "Ankara, wrappers, billboards and vehicle branding." },
  { icon: Smartphone, title: "Social media advocacy", text: "Facebook, X, TikTok and Instagram, with influencers in local languages." },
  { icon: MessagesSquare, title: "Townhalls & dialogues", text: "Community conversations on women's political participation." },
  { icon: ShoppingBag, title: "Merchandising", text: "Distribution of campaign T-shirts, caps and bags." },
  { icon: Music, title: "Community events", text: "Musicians, comedians and cultural troupes carrying the message." },
  { icon: IdCard, title: "Voter education (PVC drive)", text: "Sensitisation on collecting PVCs and how to vote." },
];

const IMPACT = [
  "Increased women voter turnout nationwide.",
  "Stronger policy representation for women in governance.",
  "Greater civic knowledge and an empowered electorate.",
  "Sustained momentum for gender equity in Nigeria's democratic system.",
];

function WomenVotersDrivePage() {
  return (
    <article>
      {/* HERO */}
      <header className="relative min-h-[88svh] overflow-hidden bg-primary text-white">
        <img
          src={WOMEN_VOTERS_PHOTOS.groupOnStage}
          alt="Pan African Women Projects leaders on stage at the unveiling of the 20 Million Women Voters Drive in Abuja"
          className="absolute inset-0 h-full w-full object-cover animate-ken-burns"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/20" />
        <div className="relative z-10 container-pa flex min-h-[88svh] flex-col justify-end pb-16 pt-32">
          <Link to="/news" className="mb-8 inline-flex w-fit items-center gap-2 text-sm text-white/80 hover:text-gold transition-colors">
            <ArrowLeft className="h-4 w-4" /> All news
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-green-pa px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">Featured</span>
            <span className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Nigeria 2027 General Elections</span>
          </div>
          <h1 className="mt-5 max-w-5xl text-4xl md:text-6xl lg:text-7xl font-display leading-[1] text-balance">
            20 Million Women Voters Drive
          </h1>
          <p className="mt-6 max-w-3xl text-lg md:text-xl text-white/85 text-pretty">
            Pan African Women Projects has launched a nationwide campaign to mobilise, educate and empower 20 million Nigerian women
            to collect their PVCs and vote in the 2027 General Elections.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/75">
            <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-gold" /> Abuja, Nigeria</span>
            <span className="inline-flex items-center gap-2"><Calendar className="h-4 w-4 text-gold" /> Campaign: November 2026 – February 2027</span>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {["Our Voice", "Our Vote", "Our Future"].map((t) => (
              <span key={t} className="rounded-full border border-gold/60 bg-black/30 px-4 py-2 font-display text-lg italic text-gold backdrop-blur">
                {t}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* AS SEEN ON */}
      <section className="border-b border-border bg-secondary">
        <div className="container-pa flex flex-col gap-4 py-6 md:flex-row md:items-center">
          <div className="shrink-0 text-xs uppercase tracking-[0.25em] text-muted-foreground font-semibold">As seen on</div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {AS_SEEN_ON.map((o) => (
              <a key={o} href="#media" className="font-display text-lg text-primary hover:text-gold transition-colors">
                {o}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-primary text-white">
        <div className="container-pa grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-white/10">
          {STATS.map((s) => (
            <div key={s.l} className="px-4 py-10 text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl font-display text-gold whitespace-nowrap">{s.v}</div>
              <div className="mt-2 text-xs uppercase tracking-[0.2em] text-white/70">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* STORY */}
      <section className="py-20 md:py-28">
        <div className="container-pa grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6 text-lg leading-relaxed text-foreground/85">
            <p className="text-2xl md:text-3xl font-display leading-snug text-foreground text-pretty">
              In Abuja, Pan African Women Projects (PAWP) unveiled its flagship civic campaign for the 2027 General Elections:
              the <strong className="text-primary">20 Million Women Voters Drive</strong>.
            </p>
            <p>
              The campaign runs from November 2026 to February 2027 under the theme <em>“Our Voice, Our Vote, Our Future.”</em> It aims to
              ensure that Nigerian women not only register, but collect their Permanent Voter Cards (PVCs), turn out on election day and
              help shape a more inclusive democracy.
            </p>
            <p>
              Speaking at the unveiling, PAWP's Head of Mission, <strong>Dr. (Mrs.) Eno Ben Udensi</strong>, noted that women made up
              47.5 per cent of registered voters in 2023 but turned out in comparatively low numbers. That gap is what the campaign sets out
              to close. PAWP will mobilise at the grassroots in all 36 states and the FCT, with women champions in every ward. The
              organisation stressed that the drive is strictly non-partisan.
            </p>
            <p>
              The keynote address was delivered by <strong>Chief Dr. (Mrs.) Rose Oriaran</strong>, Secretary of the Independent National
              Electoral Commission (INEC). She encouraged women to make informed choices at the polls and commended the initiative for
              putting women at the centre of voter mobilisation.
            </p>
            <blockquote className="my-10 border-l-4 border-gold pl-6 font-display text-2xl md:text-3xl italic text-primary">
              To mobilise, educate and empower 20 million Nigerian women to collect their PVCs, participate and vote — ensuring greater
              female representation and inclusive democracy.
              <footer className="mt-3 text-sm not-italic font-sans uppercase tracking-widest text-muted-foreground">The campaign goal</footer>
            </blockquote>
            <p>
              The launch drew women leaders, civil society organisations, the National Council of Women Societies (NCWS), market women and
              community mobilisers from across the country. A cultural troupe set the tone, and participants wore the campaign's green
              “Your Vote Will Count” caps and T-shirts. National broadcasters covered the event, including NTA, Arise News, TVC News, AIT and
              Radio Nigeria.
            </p>
          </div>

          <aside className="lg:col-span-5 space-y-8">
            <div className="overflow-hidden rounded-3xl">
              <img src={WOMEN_VOTERS_PHOTOS.podium} alt="Guests at the unveiling ceremony" className="w-full aspect-[3/2] object-cover" loading="lazy" />
            </div>
            <div className="rounded-3xl border border-border bg-card p-8">
              <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Objectives</div>
              <ul className="mt-5 space-y-4">
                {OBJECTIVES.map((o, i) => (
                  <li key={o} className="flex gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                      {i + 1}
                    </span>
                    <span className="text-foreground/85">{o}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-secondary p-8">
              <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Coverage</div>
              <p className="mt-3 text-foreground/85">Nationwide: all 36 states and the FCT, across the six geopolitical zones.</p>
              <div className="mt-5 grid grid-cols-2 gap-2">
                {ZONES.map((z) => (
                  <div key={z} className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-sm font-medium">
                    <MapPin className="h-4 w-4 shrink-0 text-green-pa" /> {z}
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* SPEAKERS */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="container-pa">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">At the unveiling</div>
            <h2 className="mt-4 text-4xl md:text-5xl font-display text-balance">Voices on the podium</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {WOMEN_VOTERS_SPEAKERS.map((s, i) => (
              <figure
                key={s.name}
                className={`group overflow-hidden rounded-2xl bg-card border border-border ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${i === 4 ? "sm:col-span-2 lg:col-span-2" : ""}`}
              >
                <div className="overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.name}
                    className="w-full aspect-[3/2] object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <figcaption className="p-6">
                  <div className={`font-display ${i < 2 ? "text-2xl md:text-3xl" : "text-xl"}`}>{s.name}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{s.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* MEDIA */}
      <section id="media" className="scroll-mt-24 py-20 md:py-28">
        <div className="container-pa">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">In the news</div>
              <h2 className="mt-4 text-4xl md:text-5xl font-display text-balance">Watch & listen to the coverage</h2>
            </div>
            <a
              href="https://radionigeria.gov.ng/2026/11/04/2027-group-mobilises-women-for-increased-electoral-participation/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-primary hover:border-primary transition-colors"
            >
              Read on Radio Nigeria <ExternalLink className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {WOMEN_VOTERS_MEDIA.map((m) => (
              <MediaCard key={m.outlet + m.title} item={m} />
            ))}
          </div>
        </div>
      </section>

      {/* ACTIVITIES */}
      <section className="bg-primary text-white py-20 md:py-28">
        <div className="container-pa">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">How we will reach 20 million women</div>
            <h2 className="mt-4 text-4xl md:text-5xl font-display text-balance">Key activities</h2>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ACTIVITIES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <Icon className="h-7 w-7 text-gold" />
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-white/70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <PhotoGallery />

      {/* IMPACT + CTA */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="container-pa grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Expected impact</div>
            <h2 className="mt-4 text-4xl md:text-5xl font-display text-balance">
              A stronger democracy, <span className="italic text-primary">with women at its centre.</span>
            </h2>
            <ul className="mt-8 space-y-4">
              {IMPACT.map((i) => (
                <li key={i} className="flex gap-3 text-lg text-foreground/85">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-green-pa" /> {i}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-royal p-10 text-white">
            <Megaphone className="h-10 w-10 text-gold" />
            <h3 className="mt-6 text-3xl md:text-4xl font-display text-balance">Have you collected your PVC?</h3>
            <p className="mt-4 text-white/80">
              Join the movement: volunteer as a ward champion, partner with us, or support the drive in your community.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-gold-foreground hover:bg-white transition-colors">
                Join the drive <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="rounded-full border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold hover:bg-white/15">
                Partner with us
              </Link>
              <Link to="/donate" className="rounded-full border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold hover:bg-white/15">
                Donate
              </Link>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}

function MediaCard({ item }: { item: MediaItem }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      {item.kind === "youtube" && (
        <div className="relative aspect-video bg-black">
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${item.id}`}
            title={`${item.outlet}: ${item.title}`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      )}
      {item.kind === "video" && (
        <div className="aspect-video bg-black">
          <video className="h-full w-full" controls preload="none" poster={item.poster} playsInline>
            <source src={item.src} type="video/mp4" />
          </video>
        </div>
      )}
      {item.kind === "audio" && (
        <div className="flex aspect-video flex-col items-center justify-center gap-6 bg-gradient-royal p-8 text-white">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gold/20 ring-1 ring-gold/50">
            <Radio className="h-10 w-10 text-gold" />
          </div>
          <audio className="w-full max-w-md" controls preload="none" src={item.src} />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold">
          {item.kind === "audio" ? <Radio className="h-4 w-4" /> : <PlayCircle className="h-4 w-4" />}
          {item.outlet}
        </div>
        <h3 className="mt-2 text-lg font-semibold leading-snug">{item.title}</h3>
        {item.kind === "audio" && item.link && (
          <a href={item.link} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary link-underline w-fit">
            Read the article <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}

function PhotoGallery() {
  const [open, setOpen] = useState<number | null>(null);
  const total = WOMEN_VOTERS_GALLERY.length;
  const go = (d: number) => setOpen((i) => (i === null ? i : (i + d + total) % total));

  return (
    <section className="py-20 md:py-28">
      <div className="container-pa">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Photo gallery</div>
          <h2 className="mt-4 text-4xl md:text-5xl font-display text-balance">Scenes from the unveiling</h2>
        </div>
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-3 grid-flow-dense auto-rows-[9rem] sm:auto-rows-[12rem] lg:auto-rows-[15rem] gap-3 md:gap-5">
          {WOMEN_VOTERS_GALLERY.map((p, i) => (
            <button
              key={p.src}
              onClick={() => setOpen(i)}
              className={`group overflow-hidden rounded-2xl bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${p.tall ? "row-span-2" : ""} ${i === 0 ? "col-span-2 row-span-2" : ""}`}
              aria-label={`Open photo: ${p.alt}`}
            >
              <img src={p.src} alt={p.alt} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      {open !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(null)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(null);
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
          tabIndex={-1}
          ref={(el) => el?.focus()}
        >
          <img
            src={WOMEN_VOTERS_GALLERY[open].src}
            alt={WOMEN_VOTERS_GALLERY[open].alt}
            className="max-h-[85vh] max-w-full rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button aria-label="Close" onClick={() => setOpen(null)} className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20">
            <X className="h-6 w-6" />
          </button>
          <button aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); go(-1); }} className="absolute left-3 rounded-full bg-white/10 p-2 text-white hover:bg-white/20">
            <ChevronLeft className="h-7 w-7" />
          </button>
          <button aria-label="Next photo" onClick={(e) => { e.stopPropagation(); go(1); }} className="absolute right-3 rounded-full bg-white/10 p-2 text-white hover:bg-white/20">
            <ChevronRight className="h-7 w-7" />
          </button>
          <div className="absolute bottom-4 text-sm text-white/70">{open + 1} / {total}</div>
        </div>
      )}
    </section>
  );
}
