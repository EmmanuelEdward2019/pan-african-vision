import { createFileRoute, Link } from "@tanstack/react-router";
import founder from "@/assets/profile founder.jpeg";
import sibongileImg from "@/assets/WhatsApp Image 2026-06-16 at 11.44.15 AM.jpeg";
import natashaImg from "@/assets/WhatsApp Image 2026-06-16 at 11.47.55 AM.jpeg";
import candiceImg from "@/assets/Amb. Candice Solomons Public: Government Communications.jpeg";
import florenceImg from "@/assets/MS FLORENCE MATJILA  OBSERVATION:ADVOCACY.jpeg";
import thandoImg from "@/assets/MS THANDO POOTONA EVENT: BRANDS EXECUTIVE.jpeg";

export const Route = createFileRoute("/trustees")({
  head: () => ({
    meta: [
      { title: "Board of Trustees — PAWP" },
      { name: "description", content: "Meet the women leading Pan African Women Projects — the Board of Trustees, Advisory Council and continental executive." },
    ],
  }),
  component: TrusteesPage,
});

const BOARD = [
  { name: "Mrs Sibongile Dumo", role: "Chairperson", country: "South Africa", image: sibongileImg },
  { name: "Ms Nadine Bombile", role: "Vice Chairwoman", country: "DR Congo" },
  { name: "Dr. (Mrs.) Eno Ben Udensi", role: "Head of Mission", country: "Nigeria", image: founder },
  { name: "Mrs Natasha Shora", role: "Secretary General", country: "Kenya", image: natashaImg },
  { name: "Dr Amal Al Hassan", role: "Trustee", country: "Sudan" },
];

const COUNCIL = [
  { name: "Amb. Gertrude Mongella", country: "Tanzania" },
  { name: "Prof. Lamiaa Mohsen", country: "Egypt" },
];

const EXECUTIVES = [
  { name: "Amb. Candice Solomons", role: "Public/ Government Communication", image: candiceImg },
  { name: "Ms Florence Matjila", role: "Observations/ Advocacy", image: florenceImg },
  { name: "Ms Thando Pootona", role: "Event/Brands Executive", image: thandoImg },
  { name: "Dr Aaliyah Al Halawany", role: "Projects/Policy" },
  { name: "Mrs Nicole Ramazani", role: "Youth/ PWDs Executive" },
  { name: "Barr. (Mrs) Unyime Umoh", role: "Legal Adviser" },
];

function TrusteesPage() {
  return (
    <>
      <section className="pt-40 pb-16 bg-secondary">
        <div className="container-pa">
          <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Leadership</div>
          <h1 className="mt-4 text-5xl md:text-7xl font-display leading-[1] max-w-4xl text-balance">
            Women leading <span className="italic text-primary">a continent.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Our Board of Trustees and Advisory Council bring decades of governance, advocacy and humanitarian leadership to PAWP's continental mission.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-pa">
          <h2 className="text-2xl font-display mb-8">Board of Trustees</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BOARD.map((p, i) => (
              <article key={p.name} className="group rounded-3xl overflow-hidden border border-border bg-card hover:-translate-y-1 transition-all">
                <div className="aspect-[4/5] relative overflow-hidden bg-gradient-royal">
                  {p.image ? (
                    <img src={p.image} alt={p.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-white/30 font-display text-7xl">
                      {p.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/90 to-transparent text-white">
                    <div className="text-xs uppercase tracking-widest text-gold font-bold">{p.role}</div>
                    <div className="mt-1 font-display text-2xl leading-tight">{p.name}</div>
                    <div className="text-sm text-white/70 mt-1">{p.country}</div>
                    {i === 2 && (
                      <Link to="/eno-ben-udensi" className="inline-block mt-3 px-4 py-1.5 border border-gold text-gold text-xs font-semibold rounded-full hover:bg-gold hover:text-black transition-colors">
                        View Profile
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-20">
        <div className="container-pa">
          <h2 className="text-2xl font-display mb-8">Managing Executives</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {EXECUTIVES.map((p) => (
              <article key={p.name} className="group rounded-3xl overflow-hidden border border-border bg-card hover:-translate-y-1 transition-all">
                <div className="aspect-[4/5] relative overflow-hidden bg-gradient-royal">
                  {p.image ? (
                    <img src={p.image} alt={p.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-white/30 font-display text-7xl">
                      {p.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/90 to-transparent text-white">
                    <div className="text-xs uppercase tracking-widest text-gold font-bold">{p.role}</div>
                    <div className="mt-1 font-display text-2xl leading-tight">{p.name}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-pa">
          <h2 className="text-2xl font-display mb-8">Advisory Council</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {COUNCIL.map((p) => (
              <div key={p.name} className="rounded-2xl border border-border bg-card p-8">
                <div className="text-xs uppercase tracking-widest text-gold font-semibold">Advisor</div>
                <div className="mt-2 font-display text-xl">{p.name}</div>
                <div className="text-sm text-muted-foreground mt-1">{p.country}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
