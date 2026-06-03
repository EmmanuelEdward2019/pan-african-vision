import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import logo from "@/assets/logo.jpg.asset.json";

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
  { label: "Observation Mission", to: "/observation" },
  { label: "Blog", to: "/blog" },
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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container-pa flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo.url} alt="Pan African Women Projects" className="h-12 w-auto" width={120} height={48} />
          <span className={`hidden md:block text-sm font-medium tracking-wide ${scrolled || open ? "text-primary" : "text-white drop-shadow"}`}>
            PAWP
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {nav.map((item) => {
            const active = pathname === item.to || (item.to !== "/" && pathname.startsWith(item.to));
            const textColor = scrolled ? "text-foreground" : "text-white";
            return (
              <div key={item.to} className="group relative">
                <Link
                  to={item.to}
                  className={`flex items-center gap-1 text-sm font-medium transition-colors ${textColor} hover:text-gold ${active ? "text-gold!" : ""}`}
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

        <div className="hidden lg:flex items-center gap-3">
          <Link to="/contact" className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-gold-foreground hover:bg-orange-pa hover:text-white transition-colors">
            Donate
          </Link>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className={`lg:hidden p-2 ${scrolled || open ? "text-foreground" : "text-white"}`}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="container-pa py-4 flex flex-col gap-1">
            {nav.map((item) => (
              <Link key={item.to} to={item.to} className="rounded-md px-3 py-3 text-base font-medium hover:bg-muted">
                {item.label}
              </Link>
            ))}
            <Link to="/contact" className="mt-2 rounded-full bg-gold px-5 py-3 text-center font-semibold text-gold-foreground">
              Donate
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
