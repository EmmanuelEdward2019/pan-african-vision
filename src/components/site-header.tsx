import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import logo from "@/assets/logo2.png";

const nav = [
  { label: "Home", to: "/" },
  {
    label: "About Us",
    to: "/about",
    children: [
      { label: "Profile", to: "/about#profile" },
      { label: "Vision & Mission", to: "/about#vision" },
      { label: "Organs & Functions", to: "/about#organs" },
      { label: "Board of Trustees", to: "/trustees" },
    ],
  },
  { label: "Projects", to: "/projects" },
  { label: "Events", to: "/events" },
  { label: "News", to: "/news" },
  { label: "Blog", to: "/blog" },
  { label: "Observation Mission", to: "/observation" },
  { label: "Gallery", to: "/gallery" },

  { label: "Contact", to: "/contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 bg-white border-b border-border shadow-sm`}
    >
      <div className="container-pa flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Pan African Women Projects" className="h-12 xl:h-14 w-auto object-contain" />
        </Link>

        <nav className="hidden lg:flex items-center gap-3.5 xl:gap-7">
          {nav.map((item) => {
            const active = pathname === item.to || (item.to !== "/" && pathname.startsWith(item.to));
            const textColor = "text-foreground";
            return (
              <div key={item.to} className="group relative">
                <Link
                  to={item.to}
                  className={`flex items-center gap-1 whitespace-nowrap text-[13px] xl:text-sm font-medium transition-colors ${textColor} hover:text-gold ${active ? "text-gold!" : ""}`}
                >
                  {item.label}
                  {item.children && <ChevronDown className="h-3.5 w-3.5" />}
                </Link>
                {item.children && (
                  <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-3 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                    <div className="min-w-56 rounded-xl border border-border bg-card p-2 shadow-xl">
                      {item.children.map((c) => (
                        <a key={c.to} href={c.to} className="block rounded-md px-3 py-2 text-sm text-foreground hover:bg-muted">
                          {c.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0">
          <Link to="/register" className="text-[13px] xl:text-sm font-semibold text-foreground hover:text-gold transition-colors mr-1 xl:mr-2">
            Register
          </Link>
          <Link to="/donate" className="rounded-full bg-gold px-4 xl:px-5 py-2.5 text-[13px] xl:text-sm font-semibold text-gold-foreground hover:bg-orange-pa hover:text-white transition-colors">
            Donate
          </Link>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className={`lg:hidden p-2 text-foreground`}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-white">
          <div className="container-pa py-4 flex flex-col gap-1">
            {nav.map((item) => (
              <MobileMenuItem key={item.to} item={item} setOpen={setOpen} />
            ))}
            <Link to="/register" onClick={() => setOpen(false)} className="mt-2 rounded-md px-3 py-3 text-base font-medium hover:bg-muted">
              Register
            </Link>
            <Link to="/donate" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-gold px-5 py-3 text-center font-semibold text-gold-foreground">
              Donate
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function MobileMenuItem({ item, setOpen }: { item: any; setOpen: (v: boolean) => void }) {
  const [expanded, setExpanded] = useState(false);
  
  if (item.children) {
    return (
      <div className="flex flex-col">
        <button 
          onClick={() => setExpanded(!expanded)}
          className="flex items-center justify-between rounded-md px-3 py-3 text-base font-medium hover:bg-muted text-left"
        >
          {item.label}
          <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
        </button>
        {expanded && (
          <div className="flex flex-col ml-4 border-l-2 border-muted pl-2 mt-1">
            {item.children.map((child: any) => (
              <a 
                key={child.to} 
                href={child.to} 
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium hover:bg-muted text-foreground"
              >
                {child.label}
              </a>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link 
      to={item.to} 
      onClick={() => setOpen(false)}
      className="rounded-md px-3 py-3 text-base font-medium hover:bg-muted"
    >
      {item.label}
    </Link>
  );
}
