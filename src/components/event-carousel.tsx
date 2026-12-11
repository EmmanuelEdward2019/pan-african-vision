import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { DEFAULT_EVENTS_PAGE, type EventsPageContent } from "@/lib/events-page-content";
import { resolveImage } from "@/lib/site-assets";

export function EventCarousel({ content = DEFAULT_EVENTS_PAGE.carousel }: { content?: EventsPageContent["carousel"] }) {
  const images = content.images.map((i) => ({ src: resolveImage(i.src), alt: i.alt })).filter((i) => i.src);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    let animationId: number;
    let lastTime = performance.now();

    const scroll = (time: number) => {
      if (scrollRef.current && !isHovered) {
        // Increment scroll position smoothly based on time delta
        const delta = time - lastTime;
        if (delta > 16) { // Approx 60fps
          scrollRef.current.scrollLeft += 1;
          // If we've scrolled past half the width (which is one full set of images), reset to 0
          if (scrollRef.current.scrollLeft >= scrollRef.current.scrollWidth / 2) {
            scrollRef.current.scrollLeft = 0;
          }
          lastTime = time;
        }
      } else {
        lastTime = time;
      }
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, [isHovered]);

  return (
    <section className="py-24 bg-background overflow-hidden relative">
      <div className="container-pa text-center mb-12">
        <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">{content.kicker}</div>
        <h2 className="mt-4 text-4xl md:text-5xl font-display text-balance">
          {content.title} {content.highlight && <span className="italic text-primary">{content.highlight}</span>}
        </h2>
      </div>

      {/* Scrollable Wrapper */}
      <div className="flex w-full overflow-x-auto relative pb-4 scrollbar-hide"
           ref={scrollRef}
           onMouseEnter={() => setIsHovered(true)}
           onMouseLeave={() => setIsHovered(false)}
           onTouchStart={() => setIsHovered(true)}
           onTouchEnd={() => setIsHovered(false)}>
        <style dangerouslySetInnerHTML={{__html: `
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}} />
        <div className="flex w-max gap-4 px-4 md:px-2">
          {/* Duplicate list twice for seamless looping */}
          {[...images, ...images].map((img, i) => (
            <div key={i} className="relative h-64 md:h-80 rounded-2xl overflow-hidden shrink-0">
              <img src={img.src} alt={i < images.length ? img.alt : ""} aria-hidden={i >= images.length || undefined} className="w-auto h-full object-contain hover:scale-105 transition-transform duration-500 bg-black/5" loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      <div className="container-pa mt-16 flex justify-center">
        <Link to="/events" className="rounded-full bg-primary px-8 py-3.5 font-semibold text-primary-foreground hover:bg-gold hover:text-gold-foreground transition-colors shadow-sm">
          {content.buttonLabel || "View Upcoming Events"}
        </Link>
      </div>
    </section>
  );
}
