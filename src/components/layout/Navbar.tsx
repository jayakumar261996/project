import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { siteData } from "../../config/siteData";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[rgba(var(--bg-rgb),0.95)] backdrop-blur-md shadow-2xl py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent-soft)] flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:shadow-amber-500/40 transition-shadow">
            <span className="text-[var(--bg)] font-black text-sm">✝</span>
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-none tracking-wide font-[Cinzel,serif]">
              {siteData.church.name}
            </p>
            <p className="text-[var(--accent)] text-[10px] tracking-[0.2em] uppercase font-light">
              India
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {siteData.routes.filter((route) => route.nav).map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`relative px-4 py-2 text-sm tracking-wider uppercase font-medium transition-colors duration-200 ${
                isActive(item.path)
                  ? "text-[var(--accent)]"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {item.label}
              {isActive(item.path) && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--accent)]" />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button
            asChild
            className="bg-[var(--accent)] hover:bg-[var(--accent-soft)] text-[var(--bg)] font-semibold text-xs tracking-widest uppercase px-5 rounded-none"
          >
            <Link to="/prayer">Pray With Us</Link>
          </Button>
        </div>

        {/* Mobile Menu */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="text-white">
              <Menu size={22} />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="bg-[var(--bg)] border-[rgba(var(--accent-rgb),0.2)] w-72"
          >
            <div className="flex flex-col gap-1 mt-10">
              <div className="flex items-center gap-3 mb-8 px-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[color:var(--accent)] to-[color:var(--accent-soft)] flex items-center justify-center">
                  <span className="text-[var(--bg)] font-black text-xs">✝</span>
                </div>
                <p className="text-white font-bold text-sm font-[Cinzel,serif]">
                  {siteData.church.name}
                </p>
              </div>
              {siteData.routes.filter((route) => route.nav).map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={`px-4 py-3 text-sm tracking-wider uppercase font-medium transition-colors border-l-2 ${
                    isActive(item.path)
                      ? "text-[var(--accent)] border-[var(--accent)] bg-[rgba(var(--accent-rgb),0.05)]"
                      : "text-white/60 border-transparent hover:text-white hover:border-white/30"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-6 px-2">
                <Button
                  asChild
                  className="w-full bg-[var(--accent)] hover:bg-[var(--accent-soft)] text-[var(--bg)] font-semibold text-xs tracking-widest uppercase rounded-none"
                >
                  <Link to="/prayer" onClick={() => setOpen(false)}>
                    Pray With Us
                  </Link>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}