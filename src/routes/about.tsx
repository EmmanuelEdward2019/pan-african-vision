import { createFileRoute, Link } from "@tanstack/react-router";
import { OrgansSection } from "@/components/organs-section";
import founder from "@/assets/profile founder.jpeg";
import hero from "@/assets/slider3.jpeg";
import profilePdf from "@/assets/PAN AFRICAN WOMON PROJECT PROFILE B-1.pdf";
import slide4 from "@/assets/4.jpeg";
import match7 from "@/assets/Match 7.jpeg";
import wk5 from "@/assets/workshop5.jpeg";
import wk7 from "@/assets/workshop7.jpeg";
import { Download } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About PAWP — Profile, Vision & Mission" },
      { name: "description", content: "Pan African Women Projects: a continental, non-profit movement of African women advancing education, health, advocacy and development." },
      { property: "og:title", content: "About Pan African Women Projects" },
      { property: "og:description", content: "Our profile, vision, mission and seven organs of action." },
      { property: "og:image", content: hero },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="relative pt-40 pb-24 bg-primary text-white overflow-hidden">
        <img src={hero} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/80 to-primary" />
        <div className="container-pa relative">
          <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">About Us</div>
          <h1 className="mt-4 text-5xl md:text-7xl font-display leading-[1] max-w-4xl text-balance">
            One people. One vision. <span className="italic text-gold">One goal.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80">
            A continental movement of African women — born of careful study, lived experience, and shared resolve to transform Africa from within.
          </p>
        </div>
      </section>

      <section id="profile" className="py-24 md:py-32">
        <div className="container-pa grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Profile</div>
            <h2 className="mt-4 text-4xl font-display text-balance">A non-profit, continental institution.</h2>
            <a href={profilePdf} download="PAWP_Profile.pdf" className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-gold text-gold-foreground font-semibold rounded-full hover:bg-orange-pa transition-colors shadow-sm">
              <Download className="h-4 w-4" />
              Download Profile
            </a>
          </div>
          <div className="lg:col-span-8 space-y-6 text-lg leading-relaxed text-foreground/85">
            <p>
              Pan African Women Projects (PAWP) is a <strong>non-profit, non-governmental, non-religious and non-political</strong> organization of all African women — within the nations of Africa and across the Diaspora — together with friends of Africa.
            </p>
            <p>
              PAWP was born of a careful study, interaction and analysis of the dehumanizing plights of women in Africa, especially rural dwellers. We examined the role of women in homes, their unimaginable talent and untapped potential, the traditional, societal and economic handicaps they face, and the irresponsible attitudes of many governments towards women, children and persons with disability.
            </p>
            <p>
              From this study came a deep and unshakeable resolve: to tackle these challenges head-on, empower the African woman to live a normal and better life, and help alleviate poverty in Africa and the world.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-6">
              <img src={slide4} className="rounded-2xl w-full h-64 object-cover shadow-sm" alt="Community Action" />
              <img src={match7} className="rounded-2xl w-full h-64 object-cover shadow-sm" alt="Peace & Advocacy" />
              <img src={wk5} className="rounded-2xl w-full h-64 object-cover shadow-sm" alt="Community-Led Initiatives" />
              <img src={wk7} className="rounded-2xl w-full h-64 object-cover shadow-sm" alt="Education & Awareness" />
            </div>
          </div>
        </div>
      </section>

      <section id="vision" className="bg-secondary py-24 md:py-32">
        <div className="container-pa grid gap-10 md:grid-cols-2">
          <div className="rounded-3xl border border-border bg-card p-10">
            <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Vision</div>
            <h3 className="mt-4 text-3xl font-display italic text-primary">"One People, One Vision, One Goal."</h3>
            <p className="mt-6 text-foreground/85 leading-relaxed">
              A united Africa where every woman is empowered, every child is educated, every community has access to healthcare, and every nation upholds the dignity and rights of its people.
            </p>
          </div>
          <div className="rounded-3xl bg-gradient-royal text-white p-10">
            <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Mission</div>
            <h3 className="mt-4 text-2xl font-display leading-tight">
              To build developmental projects, mobilize, empower, and position African women as central leaders in achieving sustainable and inclusive governance.
            </h3>
          </div>
        </div>
      </section>

      <OrgansSection />

      {/* Founder / Leadership note */}
      <section className="py-24 md:py-32">
        <div className="container-pa grid gap-16 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl aspect-[4/5]">
              <img src={founder} alt="Dr. (Mrs.) Eno Ben Udensi" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <div className="text-xs uppercase tracking-widest text-gold">Leadership</div>
                <div className="text-white font-display text-xl mt-1">Dr. (Mrs.) Eno Ben Udensi</div>
                <Link to="/eno-ben-udensi" className="inline-block mt-3 px-4 py-1.5 border border-gold text-gold text-xs font-semibold rounded-full hover:bg-gold hover:text-black transition-colors">
                  View Profile
                </Link>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Continental Reach</div>
            <h2 className="mt-4 text-4xl md:text-5xl font-display text-balance">Phased across every region of Africa.</h2>
            <p className="mt-6 text-lg text-muted-foreground">
              PAWP is launched in phases across East Africa, West Africa, Central Africa, North Africa and Southern Africa — with regional headquarters anchoring rapid programme rollout and lasting community presence.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {["North Africa", "West Africa", "East Africa", "Central Africa", "Southern Africa", "Indian Ocean"].map((r) => (
                <div key={r} className="rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium">{r}</div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
