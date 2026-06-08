import { useState } from "react";
import { ChevronDown, ChevronUp, MapPin, Calendar, Users, Image as ImageIcon } from "lucide-react";

export function ProjectCard({ project, index }: { project: any; index: number }) {
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <div className={`bg-card rounded-3xl border ${expanded ? 'border-primary/20 shadow-xl' : 'border-border shadow-sm'} overflow-hidden transition-all duration-300`}>
      
      {/* Featured Image - Always visible or visible only when expanded? Let's make it visible at the top always to make the page visual */}
      {project.featuredImage && (
        <div className="relative w-full h-[30vh] md:h-[40vh] overflow-hidden cursor-pointer" onClick={() => setExpanded(!expanded)}>
          <img src={project.featuredImage} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
          
          {project.status && (
            <div className="absolute top-6 left-6 inline-flex items-center gap-2 rounded-full bg-gold px-4 py-1.5 text-xs font-semibold text-gold-foreground uppercase tracking-wider shadow-lg">
              {project.status}
            </div>
          )}
          
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
             <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-white/90 uppercase tracking-wider">
               {project.date && <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-gold" /> {project.date}</span>}
               {project.location && <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-gold" /> {project.location}</span>}
               {project.beneficiaries && <span className="flex items-center gap-1.5"><Users className="h-4 w-4 text-gold" /> {project.beneficiaries}</span>}
             </div>
          </div>
        </div>
      )}

      {/* Card Header (Title & Toggle) */}
      <div 
        className={`p-6 md:p-8 lg:p-10 cursor-pointer flex flex-col md:flex-row md:items-start justify-between gap-6 hover:bg-secondary/30 transition-colors ${project.featuredImage ? 'pt-8' : ''}`}
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex-1">
          {!project.featuredImage && (project.date || project.location) && (
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-gold uppercase tracking-wider mb-3">
              {project.date && <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {project.date}</span>}
              {project.location && <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {project.location}</span>}
            </div>
          )}
          <h3 className="text-3xl md:text-5xl font-display text-primary leading-tight">{project.title}</h3>
          {!expanded && project.preview && <p className="mt-4 text-muted-foreground text-lg">{project.preview}</p>}
        </div>
        
        <button 
          className={`flex-shrink-0 flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold transition-colors mt-2 md:mt-0 ${expanded ? 'bg-primary text-primary-foreground' : 'bg-primary/5 hover:bg-primary/10 text-primary'}`}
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

      {/* Expanded Content */}
      <div className={`transition-all duration-500 ease-in-out overflow-hidden ${expanded ? "max-h-[15000px] opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="p-6 md:p-8 lg:p-10 bg-secondary/20 border-t border-border">
          <div className="prose prose-lg prose-p:text-muted-foreground max-w-none">
            {project.content}
          </div>

          {/* Timeline */}
          {project.timeline && project.timeline.length > 0 && (
            <div className="mt-16 pt-8 border-t border-border">
              <h4 className="font-display text-2xl mb-8 text-primary">Progress Timeline</h4>
              <ol className="relative border-l-2 border-gold/40 pl-8 space-y-10 ml-4">
                {project.timeline.map((t: any, i: number) => (
                  <li key={i} className="relative">
                    <span className="absolute -left-[37px] h-4 w-4 rounded-full bg-gold ring-4 ring-background" />
                    <div className="text-xs uppercase tracking-widest text-gold font-semibold">{t.date}</div>
                    <div className="mt-1 text-xl font-display text-primary">{t.title}</div>
                    <p className="mt-2 text-muted-foreground">{t.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Gallery */}
          {project.gallery && project.gallery.length > 0 && (
            <div className="mt-16 pt-8 border-t border-border">
              <h4 className="font-display text-2xl mb-6 text-primary">Project Gallery</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {project.gallery.map((img: string, i: number) => (
                  <div key={i} className="rounded-xl overflow-hidden shadow-sm bg-black/5 group cursor-pointer aspect-[4/3] relative">
                    <img src={img} alt={`Gallery ${i}`} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {project.galleryPlaceholder && (!project.gallery || project.gallery.length === 0) && (
             <div className="mt-16 pt-8 border-t border-border">
               <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-border rounded-2xl bg-background/50 text-center">
                  <ImageIcon className="h-12 w-12 text-muted-foreground mb-4 opacity-50" />
                  <h4 className="font-display text-xl text-primary">{project.galleryPlaceholder}</h4>
                  <p className="text-muted-foreground mt-2 text-sm">Media updates will be posted here as the project progresses.</p>
               </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
}
