import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Pan African Women Projects" },
      { name: "description", content: "A visual journey of our impact across Africa." },
    ],
  }),
  component: GalleryPage,
});

const assetModules = import.meta.glob('@/assets/*.{jpeg,jpg,png}', { eager: true });
const IMAGES = Object.entries(assetModules)
  .filter(([path]) => !path.toLowerCase().includes('logo') && !path.toLowerCase().includes('favicon') && !path.toLowerCase().includes('pan african.png'))
  .map(([path, mod]: any) => mod.default);

function GalleryPage() {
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {IMAGES.map((src, i) => (
              <div key={i} className="group relative overflow-hidden rounded-2xl aspect-[4/3] bg-muted shadow-sm hover:shadow-xl transition-all">
                <img 
                  src={src} 
                  alt={`Gallery image ${i + 1}`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                  <div className="text-center text-white font-display text-xl translate-y-4 group-hover:translate-y-0 transition-transform">
                    Pan African Women Projects
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
