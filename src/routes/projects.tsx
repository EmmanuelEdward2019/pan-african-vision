import { createFileRoute } from "@tanstack/react-router";
import liberia from "@/assets/liberia.jpg";
import healthPlaceholder from "@/assets/healthcare.jpg"; // Use this as the placeholder for Bong County
import mat1 from "@/assets/Maternity Center.jpeg";
import mat2 from "@/assets/Maternity Center1.jpeg";
import mat3 from "@/assets/maternity Center2.jpeg";
import mat4 from "@/assets/maternity Center3.jpeg";
import mat5 from "@/assets/Maternity Center4.jpeg";
import mat6 from "@/assets/Maternity Center5.jpeg";
import pmat1 from "@/assets/Project Maternity.jpeg";
import pmat2 from "@/assets/Project Maternity 2.jpeg";
import pmat3 from "@/assets/Project Maternity 3.jpeg";
import pmat4 from "@/assets/Project Maternity 4.jpeg";
import s1 from "@/assets/Screenshot 2026-06-08 at 09.04.17.png";
import s2 from "@/assets/Screenshot 2026-06-08 at 09.04.32.png";
import s3 from "@/assets/Screenshot 2026-06-08 at 09.04.51.png";
import s4 from "@/assets/Screenshot 2026-06-08 at 09.05.11.png";
import s5 from "@/assets/Screenshot 2026-06-08 at 09.05.27.png";
import s6 from "@/assets/Screenshot 2026-06-08 at 09.05.41.png";
import s7 from "@/assets/Screenshot 2026-06-08 at 09.05.56.png";
import maize1 from "@/assets/Maize Mill.png";
import maize2 from "@/assets/Maize Mill2.png";
import maize3 from "@/assets/Maize Mill3.png";
import s8 from "@/assets/Screenshot 2026-06-08 at 09.06.09.png";
import s9 from "@/assets/Screenshot 2026-06-08 at 09.06.23.png";
import s10 from "@/assets/Screenshot 2026-06-08 at 09.06.38.png";
import s11 from "@/assets/Screenshot 2026-06-08 at 09.06.53.png";
import { ProjectCard } from "@/components/ProjectCard";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Current Projects — PAWP" },
      { name: "description", content: "Active humanitarian and development projects led by Pan African Women Projects, including the Liberia maternity centre." },
      { property: "og:title", content: "Current Projects — PAWP" },
      { property: "og:image", content: liberia },
    ],
  }),
  component: ProjectsPage,
});

const PROJECTS_DATA = [
  {
    title: "A Modern Maternity Centre in Bong County, Liberia",
    featuredImage: pmat1, // Featured image as requested
    status: "Flagship · Ongoing",
    date: "Flagged off 2024 — Present",
    location: "Bong County, Liberia",
    beneficiaries: "500+ women & children to benefit",
    preview: "A step in reducing maternal & infant mortality rate by Pan African Women Projects through the construction of a modern maternity centre.",
    content: (
      <div className="space-y-4">
        <p>
          Maternal and infant mortality has become one of the great concerns and calamities bedevilling the African nations. So many women, especially the rural dwellers are without doubt the victims of this nightmare. Poor government funding and attention among others have given rise to this sorry state of the African women. Besides, lack of education, poverty, lack of infrastructure and access to medicare, have contributed immensely to this nightmare.
        </p>
        <p>
          As women and mothers of Africa, we cannot fold our hands and watch our fellow African sisters lose their lives and that of the unborn child anymore hence the urgent step for this project. Pan African Women Projects has thus made it a priority among its numerous projects in the year 2024 to confront this danger head on. As such, we are poised to partner with various agencies, government, corporate bodies and philanthropists to fight this scourge bedevilling the African women and child.
        </p>
        <p>
          At present, Pan African Women Projects with the support of its partners and donations has flagged off the building of a modern maternity Centre in the Bong County of Liberia. This we hope is a step in the right direction and the first among the many that will be built across the various counties of Liberia as we hope it will obviously go a long way to reduce this threat in the Liberian society.
        </p>
        <p>
          To reduce maternal and infant mortality rate, it requires a multifaceted approach that addresses the socioeconomic, cultural, and health system factors influencing maternal and child health outcomes. Liberia has made strides in rebuilding its healthcare system following years of conflict and instability but still faces significant challenges in improving maternal and infant health.
        </p>
        <p>
          Moving forward, Liberia must prioritise investments in healthcare infrastructure, expand access to maternal and child health services, promote health education and behaviour change, empower women and girls, strengthen community-based interventions, and address underlying socioeconomic determinants of health.
        </p>
        <p>
          By implementing these recommendations and fostering collaboration between government agencies, civil society organisations, international partners, and local communities, Liberia can make significant progress in reducing maternal and infant mortality rates and improving the health and well-being of its population. It is essential to sustain momentum, monitor progress, and adapt strategies to ensure that no mother or child is left behind in Her Excellency Mrs Katumu Boakai journey towards better maternal and child health outcomes.
        </p>
      </div>
    ),
    timeline: [
      { date: "Q2 2024", title: "Flag-off Ceremony", text: "Project formally launched in partnership with Liberian community leaders." },
      { date: "Q3 2024", title: "Site Preparation", text: "Land cleared, foundations laid, local labor cooperative established." },
      { date: "Q4 2024", title: "Structural Build", text: "Main maternity ward walls and roof completed." },
      { date: "2025", title: "Equipment & Training", text: "Medical equipment procurement and midwife training program launched." },
      { date: "2026", title: "Opening", text: "Full operational handover to community health network." },
    ],
    gallery: [pmat1, pmat2, pmat3, pmat4, mat1, mat2, mat3, mat4, mat5, mat6]
  },
  {
    title: "MAMAS Farm and Food Complex Project",
    featuredImage: maize1,
    status: "Upcoming Project",
    date: "Flagoff Q1 2028",
    location: "West Africa, Southern Africa, East/North Africa, Central Africa",
    preview: "Pan African Women Projects Flagship Economic Empowerment Initiative to make African women the drivers of Africa's food security.",
    content: (
      <div className="space-y-8">
        <div>
          <h4 className="text-xl font-display text-primary mb-3">Project Vision</h4>
          <p>
            To make African women the drivers of Africa’s food security by owning the full value chain from farm to fortified maize meal. Creating jobs, wealth, and nutrition for millions of households.
          </p>
        </div>
        
        <div>
          <h4 className="text-xl font-display text-primary mb-3">Mission: From Political Voice to Economic Power</h4>
          <p className="mb-3">To use PAWP’s women’s network to establish an agro-industrial complex that:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Guarantees market for women smallholder farmers</li>
            <li>Employs 50,000+ women/youth in processing, packaging, logistics</li>
            <li>Produces affordable, fortified maize meal to fight hunger and malnutrition</li>
            <li>Positions women as owners in Africa’s agribusiness sector</li>
          </ul>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-xl font-display text-primary mb-3">Capacity & Scope</h4>
            <div className="space-y-3">
              <div>
                <strong>Maize Milling Plant:</strong> Target 50,000 MT/day installed capacity at full scale.<br/>
                <ul className="list-disc pl-5 mt-1">
                  <li>20,000 MT/day in Southern Africa</li>
                  <li>10,000 MT/day in East/North Africa</li>
                  <li>5,000 MT/day in Central Africa</li>
                  <li>West Africa plant site capacity expanding</li>
                </ul>
              </div>
              <div>
                <strong>Integrated Complex:</strong> Farm estates, silos (500,000 MT storage), fortification unit, packaging lines, labs, training center.
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-xl font-display text-primary mb-3">Products</h4>
            <p>Maize flour, semolina, grits, animal feed, fortified blends for schools/pregnant women, starch.</p>
          </div>
        </div>

        <div>
          <h4 className="text-xl font-display text-primary mb-3">MAMAS Empowerment Model</h4>
          <ul className="space-y-2">
            <li><strong>M - Market:</strong> Buy-back contracts with women maize farmers.</li>
            <li><strong>A - Assets:</strong> Women own shares in the plant through cooperatives.</li>
            <li><strong>M - Management:</strong> 70% women in plant operation.</li>
            <li><strong>A - Added Value:</strong> Training 100,000 women in agribusiness and food tech across the continent.</li>
            <li><strong>S - Social Impact:</strong> School feeding and maternal nutrition.</li>
          </ul>
        </div>
        
        <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
          <p className="italic font-medium text-primary">Currently, the project team is actively acquiring lands for plant sites and farms for cultivation in West Africa and Southern Africa.</p>
        </div>
      </div>
    ),
    timeline: [
      { date: "February 2028", title: "1st Launch: West Africa", text: "Flagoff in Nigeria." },
      { date: "October 2029", title: "2nd Launch: Southern Africa", text: "Flagoff in Namibia." },
      { date: "September 2030", title: "3rd Launch: East Africa", text: "Flagoff in Uganda." },
      { date: "December 2030", title: "4th Launch: North Africa", text: "Flagoff in Saharawi Republic." },
      { date: "April 2031", title: "5th Launch: Central Africa", text: "Flagoff in Central African Republic." }
    ],
    gallery: [maize1, maize2, maize3, s4, s7, s8, s9, s11]
  }
];

function ProjectsPage() {
  return (
    <div className="bg-background min-h-screen">
      <section className="relative pt-40 pb-24 bg-primary text-white overflow-hidden">
        <img src={liberia} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/60 to-primary" />
        <div className="container-pa relative">
          <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Current Projects</div>
          <h1 className="mt-4 text-5xl md:text-7xl font-display leading-[1] max-w-4xl text-balance">
            Building Africa, <span className="italic text-gold">one community</span> at a time.
          </h1>
        </div>
      </section>

      <section className="py-24">
        <div className="container-pa max-w-5xl flex flex-col gap-12">
          {PROJECTS_DATA.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}
