import { Link } from "@tanstack/react-router";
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
  return (
    <section className="py-24 bg-background overflow-hidden relative">
      <div className="container-pa text-center mb-12">
        <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Event Gallery</div>
        <h2 className="mt-4 text-4xl md:text-5xl font-display text-balance">
          Moments of <span className="italic text-primary">impact.</span>
        </h2>
      </div>

      {/* Marquee Wrapper */}
      <div className="flex w-full overflow-hidden relative group">
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            animation: marquee 40s linear infinite;
          }
          .animate-marquee:hover {
            animation-play-state: paused;
          }
        `}} />
        <div className="flex w-max animate-marquee gap-4 px-2">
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
