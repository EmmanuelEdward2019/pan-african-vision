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
              A visionary African woman leader whose work reflects excellence, compassion, resilience, integrity, and a lifelong dedication to empowering women and advancing humanity.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container-pa max-w-4xl space-y-8 text-lg leading-relaxed text-foreground/90">
          <p>
            Eno Ben Udensi is a Nigerian woman, policy advocate, humanitarian leader, instructor, writer, evangelist, and social development activist whose work spans governance advocacy, women empowerment, humanitarian services, and Pan-African development initiatives across Africa and the Diaspora. A Nigerian woman in the Diaspora, she is widely recognized for her commitment to social justice, leadership development, civic engagement, and humanitarian advancement within international and grassroots communities.
          </p>
          <p>
            Born into the family of Obong and Mrs. Asuquo Etukeyen (OON), the pioneer Secretary to the State Government, Akwa Ibom State and former Director-General Council, Aso Rock Villa, Abuja, Eno Ben Udensi hails from Ikot Obong Ikot Inyang Village in Etinan Local Government Area, Akwa Ibom State. Her upbringing was deeply rooted in leadership, service, discipline, and community values, which have continued to shape her lifelong dedication to humanity and nation-building.
          </p>
          <p>
            She currently serves as the Head of Mission for the Pan African Women Projects, an international organization uniting women from the fifty-four (54) African nations and the Diaspora toward collective advancement, inclusion, leadership, and sustainable development. Through this role, she has championed initiatives focused on women’s rights, youth empowerment, education, humanitarian outreach, peacebuilding, and cross-border collaboration among African communities globally.
          </p>
          <p>
            Over the years, Eno Ben Udensi has played strategic roles in election observation and democratic monitoring missions across several African countries and beyond, leading and coordinating teams committed to transparency, electoral integrity, democratic accountability, and civic participation. Her work in governance and public policy advocacy has positioned her as a respected voice in conversations surrounding democracy, gender inclusion, leadership ethics, and sustainable nation-building in Africa.
          </p>
          <p>
            As an instructor and mentor, she has trained and inspired emerging leaders, advocates, and social impact professionals, equipping them with the knowledge and tools required for transformational leadership and community engagement. She is also a prolific writer whose works and public engagements address critical social, political, developmental, and faith-based issues affecting Africa and its people.
          </p>
          <p>
            Driven by a deep passion for humanitarian and social services, Eno Ben Udensi has remained actively involved in initiatives supporting vulnerable populations, promoting social welfare, and fostering inclusive development across communities. Her commitment to service, advocacy, faith, and Pan-African unity continues to impact lives across borders and sectors.
          </p>
          <p>
            She is married to Mr. Benjamin Onyekwere Udensi, a medical scientist, consultant and businessman. A Nigerian in Diaspora, he hails from Orlu Local Government Area, Imo State, from the community of Iheteowerri, and the marriage is blessed with children.
          </p>
          <p className="font-medium text-primary text-xl border-l-4 border-gold pl-6 py-2">
            Eno Ben Udensi is regarded as a visionary African woman leader whose work reflects excellence, compassion, resilience, integrity, and a lifelong dedication to empowering women, advancing humanity, strengthening democratic values, and shaping a more equitable future for Africa and the global African community.
          </p>
        </div>
      </section>
    </>
  );
}
