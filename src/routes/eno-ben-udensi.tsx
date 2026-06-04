import { createFileRoute } from "@tanstack/react-router";
import founder from "@/assets/profile founder.jpeg";

export const Route = createFileRoute("/eno-ben-udensi")({
  head: () => ({
    meta: [
      { title: "Dr. (Mrs.) Eno Ben Udensi — Profile & Biography" },
      { name: "description", content: "Eno Ben Udensi is a Nigerian woman, policy advocate, humanitarian leader, instructor, writer, evangelist, and social development activist. Head of Mission for Pan African Women Projects." },
      { property: "og:title", content: "Dr. (Mrs.) Eno Ben Udensi" },
      { property: "og:description", content: "Head of Mission, Pan African Women Projects." },
      { property: "og:image", content: founder },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  return (
    <>
      <section className="pt-40 pb-24 bg-primary text-white">
        <div className="container-pa grid gap-16 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl aspect-[4/5] border-4 border-gold/20">
              <img src={founder} alt="Dr. (Mrs.) Eno Ben Udensi" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="text-sm uppercase tracking-widest text-gold font-semibold mb-2">Head of Mission, Pan African Women Projects</div>
            <h1 className="text-5xl md:text-6xl font-display leading-[1.1] mb-6">
              Dr. (Mrs.) Eno Ben Udensi
            </h1>
            <p className="text-xl text-white/80 leading-relaxed mb-8">
              A policy expert, Pan African gender advocate, and Head of Mission for Pan African Women Projects (PAWP).
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container-pa max-w-4xl space-y-8 text-lg leading-relaxed text-foreground/90">
          <p>
            Dr. Mrs. Eno Ben Udensi is a prominent Nigerian woman in Diaspora. A policy expert and Pan African gender Advocate. She is Head of Mission PAN AFRICAN WOMEN PROJECTS (PAWP). She is a mobilizer and over the years has mobilized African women for leadership, electoral participation, and economic empowerment.
          </p>
          <h2 className="text-2xl font-bold mt-8 mb-4 text-foreground">Key Roles & Campaigner</h2>
          <p>
            Campaigner for establishment of developmental projects across Africa for women and children through the Pan African Women Projects partners across the continent and Diaspora.
          </p>
          <h3 className="text-xl font-semibold mt-6 mb-2 text-foreground">International Election Observer</h3>
          <p>
            Led PAWP delegations to monitor elections across Africa to promote credible, peaceful, and inclusive polls.
          </p>
          <h3 className="text-xl font-semibold mt-6 mb-2 text-foreground">Advocacy Focus</h3>
          <ul className="list-disc pl-6 space-y-2 mt-2">
            <li>Women’s political participation & advocacy drives</li>
            <li>Sustainable democracy & institution building</li>
            <li>Creative industry & SME empowerment for women and youths</li>
            <li>Peacebuilding and conflict mitigation</li>
            <li>Health, education, and girl-child advocacy in schools and communities</li>
          </ul>
          <p className="mt-8">
            Under her leadership, PAWP has reached millions of women through various projects, voter education, skills acquisition, and policy advocacy. She has built partnerships with AU, ECOWAS, UN Women, Electoral Bodies in Africa, and First Ladies across Africa to advance gender-responsive governance.
          </p>
          <p className="font-medium text-primary text-xl border-l-4 border-gold pl-6 py-2 mt-8">
            A respected voice on African democracy and women’s leadership, she is frequently engaged as a speaker, panelist, and advisor on elections, gender, and development.
          </p>
        </div>
      </section>
    </>
  );
}
