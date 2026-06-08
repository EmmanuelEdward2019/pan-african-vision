import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo2.png";
import { Facebook, Twitter, Instagram, Linkedin, Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-pa py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-lg p-2">
              <img src={logo} alt="PAWP" className="h-10 w-auto" />
            </div>
            <div>
              <div className="font-display text-xl">Pan African Women Projects</div>
              <div className="text-xs uppercase tracking-[0.2em] text-gold">One People · One Vision · One Goal</div>
            </div>
          </div>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-primary-foreground/80">
            A continental humanitarian and developmental movement of African women — empowering communities through education, health, advocacy, investment and sustainable development.
          </p>
          <div className="mt-6 flex gap-3">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <a key={i} href="#" aria-label="social" className="rounded-full border border-white/20 p-2 hover:bg-gold hover:text-primary hover:border-gold transition-colors">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gold">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/about" className="link-underline">About Us</Link></li>
            <li><Link to="/projects" className="link-underline">Current Projects</Link></li>
            <li><Link to="/events" className="link-underline">Events</Link></li>
            <li><Link to="/observation" className="link-underline">Observation Mission</Link></li>
            <li><Link to="/gallery" className="link-underline">Gallery</Link></li>
            <li><Link to="/trustees" className="link-underline">Board of Trustees</Link></li>
            <li><Link to="/blog" className="link-underline">Blog</Link></li>

          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gold">Head Office</h4>
          <address className="mt-4 not-italic text-sm leading-relaxed text-primary-foreground/80">
            2nd Floor West Towers<br />
            Nelson Mandela Square, Maude Street<br />
            Sandton 2196, South Africa
          </address>
          <div className="mt-3 flex flex-col gap-2">
            <a href="mailto:info@panafricanwomenprojects.org" className="inline-flex items-center gap-2 text-sm text-gold hover:underline">
              <Mail className="h-4 w-4" /> info@panafricanwomenprojects.org
            </a>
            <a href="mailto:pawpsouthafrica@gmail.com" className="inline-flex items-center gap-2 text-sm text-gold hover:underline">
              <Mail className="h-4 w-4" /> pawpsouthafrica@gmail.com
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-pa py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Pan African Women Projects. All rights reserved.</p>
          <p>www.panafricanwomenprojects.org</p>
        </div>
      </div>
    </footer>
  );
}
