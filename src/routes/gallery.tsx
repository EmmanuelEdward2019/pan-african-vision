import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Pan African Women Projects" },
      { name: "description", content: "A visual journey of our impact across Africa." },
    ],
  }),
  component: GalleryPage,
});

const CATEGORIES = ["All", "20M Women Voters Drive", "Events", "Projects", "Observation", "Workshops / Advocacy", "Awards", "Others"];

function getCategoryAndCaption(path: string): { category: string, caption: string } {
  const p = path.toLowerCase();
  
  if (p.includes('/20m-')) return { category: '20M Women Voters Drive', caption: p.includes('speaker') ? 'Speakers at the unveiling, Abuja 2026' : 'Unveiling of the 20 Million Women Voters Drive, Abuja 2026' };
  if (p.includes('event')) return { category: 'Events', caption: 'Pan African Women Projects Event' };
  if (p.includes('project') || p.includes('maternity') || p.includes('maize') || p.includes('health') || p.includes('education') || p.includes('screenshot')) return { category: 'Projects', caption: 'Pan African Women Projects Initiative' };
  if (p.includes('election') || p.includes('botswana') || p.includes('malawi') || p.includes('shagari') || p.includes('owerri') || p.includes('itam') || p.includes('observe') || p.includes('/ed')) return { category: 'Observation', caption: 'Field Observation Mission' };
  if (p.includes('workshop') || p.includes('advocacy') || p.includes('match') || p.includes('/wk') || p.includes('/ow')) return { category: 'Workshops / Advocacy', caption: 'Sensitization & Capacity Building' };
  if (p.includes('award')) return { category: 'Awards', caption: 'Awards & Recognitions' };
  
  return { category: 'Others', caption: 'Pan African Women Projects Impact' };
}

const assetModules = import.meta.glob('@/assets/*.{jpeg,jpg,png}', { eager: true });
const IMAGES_DATA = Object.entries(assetModules)
  .filter(([path]) => {
    const p = path.toLowerCase();
    return !p.includes('logo') && 
           !p.includes('favicon') && 
           !p.includes('pan african.png') &&
           !p.includes('slider1') &&
           !p.includes('democracy') &&
           !p.includes('maternity center') &&
           !p.includes('accredit') &&
           !p.includes('letter') &&
           !p.includes('screenshot 2026-06-08 at 09.04.17.png');
  })
  .map(([path, mod]: any) => ({
    src: mod.default,
    ...getCategoryAndCaption(path)
  }));

function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredImages = activeCategory === "All" 
    ? IMAGES_DATA 
    : IMAGES_DATA.filter(img => img.category === activeCategory);
  return (
    <>
      <section className="pt-40 pb-16 bg-secondary">
        <div className="container-pa text-center">
          <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Our Impact</div>
          <h1 className="mt-4 text-5xl md:text-7xl font-display leading-[1] text-balance">
            Visualizing <span className="italic text-primary">change.</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
            Explore our initiatives, community outreach, and grassroots movements in action across the continent.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-pa">
          
          {/* Filter Tabs */}
          <div className="flex overflow-x-auto md:flex-wrap md:justify-center gap-2 mb-12 pb-4 scrollbar-hide snap-x px-4 md:px-0 -mx-4 md:mx-0">
            <style dangerouslySetInnerHTML={{__html: `
              .scrollbar-hide::-webkit-scrollbar {
                display: none;
              }
              .scrollbar-hide {
                -ms-overflow-style: none;
                scrollbar-width: none;
              }
            `}} />
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 snap-start px-5 py-2.5 rounded-full text-sm font-semibold transition-colors border ${
                  activeCategory === category 
                    ? "bg-primary text-primary-foreground border-primary" 
                    : "bg-white text-muted-foreground border-border hover:border-primary/50 hover:text-primary"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredImages.map((img, i) => (
              <div key={i} className="group relative overflow-hidden rounded-2xl bg-muted shadow-sm hover:shadow-xl transition-all break-inside-avoid">
                <img 
                  src={img.src} 
                  alt={`Gallery image ${i + 1}`}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110" 
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-end p-6">
                  <div className="text-center text-white translate-y-4 group-hover:translate-y-0 transition-transform">
                    <div className="font-display text-xl mb-1">{img.category}</div>
                    <div className="text-sm text-white/80">{img.caption}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center text-muted-foreground py-20">
              No images found in this category.
            </div>
          )}
        </div>
      </section>
    </>
  );
}
