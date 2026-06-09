import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import ev1 from "@/assets/Event1.jpeg";
import ev2 from "@/assets/Event2.jpeg";
import ev3 from "@/assets/Event3.jpeg";
import ev4 from "@/assets/Event 4.jpeg";
import ev5 from "@/assets/event5.jpeg";
import ev6 from "@/assets/event6.jpeg";
import ev7 from "@/assets/event7.jpeg";
import ev8 from "@/assets/event8.jpeg";
import ev9 from "@/assets/event 10.jpeg";
import ev10 from "@/assets/event 11.jpeg";

const EVENT_IMAGES = [ev1, ev2, ev3, ev4, ev5, ev6, ev7, ev8, ev9, ev10];

export function EventCarousel() {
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
        <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Event Gallery</div>
        <h2 className="mt-4 text-4xl md:text-5xl font-display text-balance">
          Moments of <span className="italic text-primary">impact.</span>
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
          {[...EVENT_IMAGES, ...EVENT_IMAGES].map((img, i) => (
            <div key={i} className="relative h-64 md:h-80 rounded-2xl overflow-hidden shrink-0">
              <img src={img} alt={`Event ${i}`} className="w-auto h-full object-contain hover:scale-105 transition-transform duration-500 bg-black/5" loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      <div className="container-pa mt-16 flex justify-center">
        <Link to="/events" className="rounded-full bg-primary px-8 py-3.5 font-semibold text-primary-foreground hover:bg-gold hover:text-gold-foreground transition-colors shadow-sm">
          View Upcoming Events
        </Link>
      </div>
    </section>
  );
}
