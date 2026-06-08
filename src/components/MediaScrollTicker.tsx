import img1 from "@/assets/1.jpeg";
import img2 from "@/assets/2.jpeg";
import img3 from "@/assets/3.jpeg";
import img4 from "@/assets/4.jpeg";
import img5 from "@/assets/5.jpeg";
import img6 from "@/assets/6.jpeg";
import img7 from "@/assets/7.jpeg";
import img8 from "@/assets/8.jpeg";
import img9 from "@/assets/9.jpeg";
import img10 from "@/assets/10.jpeg";
import img11 from "@/assets/11.jpeg";
import img12 from "@/assets/12.jpeg";
import img13 from "@/assets/13.jpeg";
import img14 from "@/assets/14.jpeg";
import img15 from "@/assets/15.jpeg";

const TICKER_IMAGES = [
  img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14, img15
];

export function MediaScrollTicker() {
  return (
    <div className="w-full bg-black border-y-4 border-red-600 relative flex overflow-hidden h-28 md:h-40">
      {/* "Live Broadcast" Badge */}
      <div className="absolute left-0 top-0 bottom-0 z-10 flex items-center bg-red-600 text-white px-4 md:px-8 font-display uppercase tracking-widest shadow-[10px_0_20px_rgba(0,0,0,0.8)]">
        <div className="flex flex-col items-center justify-center gap-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
            </span>
            <span className="font-bold text-sm md:text-xl">LIVE</span>
          </div>
          <span className="text-[10px] md:text-xs font-semibold opacity-90 text-center leading-tight">FIELD<br/>OBSERVATION</span>
        </div>
      </div>

      {/* Scrolling Container */}
      {/* We duplicate the array to allow for a seamless infinite scroll */}
      <div className="flex flex-1 pl-24 md:pl-40 items-center overflow-hidden">
        <div className="flex animate-marquee gap-2 md:gap-4 shrink-0 py-2">
          {[...TICKER_IMAGES, ...TICKER_IMAGES].map((img, i) => (
            <div key={i} className="relative h-24 w-36 md:h-36 md:w-56 shrink-0 rounded border border-white/20 overflow-hidden shadow-lg bg-secondary/20">
              <img 
                src={img} 
                alt={`Observation Field ${i}`} 
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
