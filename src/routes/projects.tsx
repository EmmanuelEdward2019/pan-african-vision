import { createFileRoute } from "@tanstack/react-router";
import liberia from "@/assets/liberia.jpg";
import healthPlaceholder from "@/assets/healthcare.jpg"; // Use this as the placeholder for Bong County
import mat1 from "@/assets/Maternity Center.jpeg";
import mat2 from "@/assets/Maternity Center1.jpeg";
import mat3 from "@/assets/maternity Center2.jpeg";
import mat4 from "@/assets/maternity Center3.jpeg";
import mat5 from "@/assets/Maternity Center4.jpeg";
import mat6 from "@/assets/Maternity Center5.jpeg";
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
    title: "Construction of a Maternity Centre in Liberia",
    featuredImage: mat3,
    status: "Flagship · Ongoing",
    date: "Flagged off 2024 — Present",
    location: "Monrovia Region, Liberia",
    beneficiaries: "12,000 women & children to benefit",
    preview: "Our ongoing flagship project constructing a dedicated maternity centre in the Monrovia region to drastically improve maternal and infant health outcomes.",
    content: (
      <>
        <p>
          As part of our commitment to reducing maternal and infant mortality across Africa, Pan African Women Projects has undertaken the construction of a fully equipped Maternity Centre in the Monrovia region of Liberia.
        </p>
        <p>
          This facility will serve as a sanctuary for expecting mothers, providing essential pre-natal, delivery, and post-natal care. We are working closely with local health authorities and community leaders to ensure the facility meets the highest standards and becomes a self-sustaining beacon of healthcare for the community.
        </p>
      </>
    ),
    timeline: [
      { date: "Q2 2024", title: "Flag-off Ceremony", text: "Project formally launched in partnership with Liberian community leaders." },
      { date: "Q3 2024", title: "Site Preparation", text: "Land cleared, foundations laid, local labor cooperative established." },
      { date: "Q4 2024", title: "Structural Build", text: "Main maternity ward walls and roof completed." },
      { date: "2025", title: "Equipment & Training", text: "Medical equipment procurement and midwife training program launched." },
      { date: "2026", title: "Opening", text: "Full operational handover to community health network." },
    ],
    gallery: [mat1, mat2, mat3, mat4, mat5, mat6]
  },
  {
    title: "A Modern Maternity Centre in Bong County, Liberia",
    featuredImage: healthPlaceholder,
    status: "Upcoming Project",
    date: "Flagged off 2024",
    location: "Bong County, Liberia",
    preview: "A step in reducing maternal & infant mortality rate by Pan African Women Projects.",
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
    galleryPlaceholder: "Pictures and Videos are coming soon for this project"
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
