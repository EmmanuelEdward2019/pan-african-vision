import { useState } from "react";
import { Download, ChevronDown, ChevronUp, MapPin, Calendar, Image as ImageIcon } from "lucide-react";

export function EventCard({ event, index }: { event: any; index: number }) {
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <div id={event.id} className={`scroll-mt-28 bg-card rounded-3xl border ${expanded ? 'border-primary/20 shadow-lg' : 'border-border shadow-sm'} overflow-hidden transition-all duration-300`}>
      <div 
        className="p-6 md:p-8 lg:p-10 cursor-pointer flex flex-col md:flex-row md:items-start justify-between gap-6 hover:bg-secondary/30 transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex-1">
          {(event.date || event.location) && (
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-gold uppercase tracking-wider mb-3">
              {event.date && <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {event.date}</span>}
              {event.location && <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {event.location}</span>}
            </div>
          )}
          <h3 className="text-2xl md:text-4xl font-display text-primary">{event.title}</h3>
          {event.theme && <p className="text-lg font-medium text-muted-foreground italic mt-2">"{event.theme}"</p>}
          {!expanded && <p className="mt-4 text-muted-foreground">{event.preview}</p>}
        </div>
        
        <button 
          className={`flex-shrink-0 flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold transition-colors ${expanded ? 'bg-primary text-primary-foreground' : 'bg-primary/5 hover:bg-primary/10 text-primary'}`}
          aria-label={expanded ? "Collapse Details" : "Expand Details"}
        >
          {expanded ? (
            <>
              Hide Details
              <ChevronUp className="h-5 w-5" />
            </>
          ) : (
            <>
              See Details
              <ChevronDown className="h-5 w-5" />
            </>
          )}
        </button>
      </div>

      <div className={`transition-all duration-500 ease-in-out overflow-hidden ${expanded ? "max-h-[15000px] opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="p-6 md:p-8 lg:p-10 bg-secondary/20 border-t border-border">
          <div className="prose prose-lg prose-p:text-muted-foreground max-w-none">
            {event.content}
          </div>

          {event.download && (
            <div className="mt-8 flex">
              <a href={event.download} download target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 font-semibold text-gold-foreground hover:bg-gold/90 transition-colors shadow-sm">
                <Download className="h-5 w-5" />
                {event.downloadLabel || "Download Program"}
              </a>
            </div>
          )}

          {event.awardees && event.awardees.length > 0 && (
            <div className="mt-12 pt-8 border-t border-border">
              <h4 className="font-display text-2xl mb-6 text-primary">{event.awardeesTitle || "Meet the Awardees"}</h4>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {event.awardees.map((item: string | { url: string; alt?: string }, i: number) => (
                  <div key={i} className="rounded-2xl overflow-hidden shadow-sm bg-white flex items-center justify-center border border-border/50 p-4">
                    <img src={typeof item === "string" ? item : item.url} alt={(typeof item === "string" ? "" : item.alt) || "Awardee"} className="w-full h-auto object-contain hover:scale-105 transition-transform duration-300" loading="lazy" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {event.gallery && event.gallery.length > 0 && (
            <div className="mt-12">
              <h4 className="font-display text-2xl mb-6 text-primary">Event Gallery</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {event.gallery.map((item: string | { url: string; alt?: string }, i: number) => {
                  const img = typeof item === "string" ? item : item.url;
                  const alt = (typeof item === "string" ? "" : item.alt) || `${event.title} photo ${i + 1}`;
                  return (
                  <div key={i} className="rounded-xl overflow-hidden shadow-sm bg-black/5 group cursor-pointer aspect-square relative">
                    <img src={img} alt={alt} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
                  </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
