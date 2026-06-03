import React from "react";

interface EventGalleryMarqueeProps {
  images: string[];
}

export function EventGalleryMarquee({ images }: EventGalleryMarqueeProps) {
  // Split images into two rows for the double marquee
  const mid = Math.ceil(images.length / 2);
  const row1 = images.slice(0, mid);
  const row2 = images.slice(mid);

  return (
    <div className="w-full overflow-hidden relative flex flex-col gap-4">
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee-left {
          animation: marquee-left 40s linear infinite;
        }
        .animate-marquee-right {
          animation: marquee-right 40s linear infinite;
        }
        .animate-marquee-left:hover, .animate-marquee-right:hover {
          animation-play-state: paused;
        }
      `}} />
      
      {/* Row 1 - Scrolls Left */}
      <div className="flex w-max animate-marquee-left gap-4 px-2">
        {[...row1, ...row1, ...row1, ...row1].map((img, i) => (
          <div key={i} className="relative h-48 md:h-64 rounded-xl overflow-hidden shrink-0 bg-secondary flex items-center justify-center shadow-sm">
            <img src={img} alt="Event Highlights" className="w-auto h-full object-contain hover:scale-105 transition-transform duration-500" loading="lazy" />
          </div>
        ))}
      </div>

      {/* Row 2 - Scrolls Right */}
      <div className="flex w-max animate-marquee-right gap-4 px-2">
        {[...row2, ...row2, ...row2, ...row2].map((img, i) => (
          <div key={i} className="relative h-48 md:h-64 rounded-xl overflow-hidden shrink-0 bg-secondary flex items-center justify-center shadow-sm">
            <img src={img} alt="Event Highlights" className="w-auto h-full object-contain hover:scale-105 transition-transform duration-500" loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
}
