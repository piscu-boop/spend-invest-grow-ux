import LanguageToggle from "./LanguageToggle";
import { Link, useLocation } from "react-router-dom";
import { memo, useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface NavigationProps {
  onOpenBeta?: () => void;
}

// Mismo diseño que el navbar en producción (transparente arriba, sólido con
// blur al scrollear, toggle de banderas); links adaptados a la home nueva.
const SECTION_LINKS = {
  es: [
    { href: "#estandar", label: "El estándar" },
    { href: "#beneficios", label: "Beneficios" },
    { href: "#tecnologia", label: "Tecnología" },
    { href: "#prensa", label: "Prensa" },
  ],
  en: [
    { href: "#estandar", label: "The standard" },
    { href: "#beneficios", label: "Benefits" },
    { href: "#tecnologia", label: "Technology" },
    { href: "#prensa", label: "Press" },
  ],
};

const ROUTE_LINKS = {
  es: [{ href: "/campus", label: "UX Campus" }, { href: "/careers", label: "Careers" }],
  en: [{ href: "/campus", label: "UX Campus" }, { href: "/careers", label: "Careers" }],
};

const content = {
  es: { cta: "Agendar demo", openMenu: "Abrir menú", closeMenu: "Cerrar menú" },
  en: { cta: "Book a demo", openMenu: "Open menu", closeMenu: "Close menu" },
};

const SECTION_IDS = ["estandar", "beneficios", "tecnologia", "prensa", "hablemos"];

const Navigation: React.FC<NavigationProps> = () => {
  const location = useLocation();
  const { language } = useLanguage();
  const c = content[language];
  const sectionLinks = SECTION_LINKS[language];
  const routeLinks = ROUTE_LINKS[language];
  const isHomePage = location.pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  useEffect(() => {
    if (!isHomePage) return;
    const elements = SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { threshold: 0.3 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHomePage]);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setOpen(false);
    if (!isHomePage) return;
    e.preventDefault();
    const el = document.getElementById(href.slice(1));
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const sectionHref = (href: string) => (isHomePage ? href : `/${href}`);

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled || open
            ? "border-b border-white/10 bg-nav-solid/80 backdrop-blur-xl"
            : "bg-transparent",
        ].join(" ")}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-6">
          <Link to="/" className="flex flex-shrink-0 items-center gap-2">
            <img src="/lovable-uploads/logo-capital.png" alt="UX Capital" className="h-7 w-auto md:h-8" />
          </Link>

          <nav className="hidden items-center gap-5 whitespace-nowrap lg:flex xl:gap-7">
            {sectionLinks.map((l) => (
              <a
                key={l.href}
                href={sectionHref(l.href)}
                onClick={(e) => handleAnchorClick(e, l.href)}
                className={`text-sm font-medium transition-colors ${
                  active === l.href ? "text-teal" : "text-uxc-muted-foreground hover:text-white"
                }`}
              >
                {l.label}
              </a>
            ))}
            {routeLinks.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                className={`text-sm font-medium transition-colors ${
                  location.pathname.startsWith(l.href) ? "text-teal" : "text-uxc-muted-foreground hover:text-white"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <div className="flex items-center rounded-full border border-white/15 bg-white/8 px-3 py-1 backdrop-blur">
              <LanguageToggle />
            </div>
            <a
              href={sectionHref("#hablemos")}
              onClick={(e) => handleAnchorClick(e, "#hablemos")}
              className="inline-flex items-center whitespace-nowrap rounded-full bg-teal px-5 py-2 text-sm font-semibold text-navy-deep transition hover:opacity-90 hover:text-navy-deep"
            >
              {c.cta}
            </a>
          </div>

          <button
            onClick={() => setOpen((o) => !o)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/15 lg:hidden"
            aria-label={open ? c.closeMenu : c.openMenu}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Fuera del <header>: su backdrop-blur lo volvería el contenedor del
          overlay fijo y el menú quedaría con alto 0. */}
      {open && (
        <div className="fixed inset-0 top-16 z-50 overflow-y-auto bg-navy-deep lg:hidden">
          <nav className="flex flex-col gap-1 px-6 pb-8 pt-4">
            {sectionLinks.map((l) => (
              <a
                key={l.href}
                href={sectionHref(l.href)}
                onClick={(e) => handleAnchorClick(e, l.href)}
                className={`border-b border-white/5 py-4 font-display text-xl ${active === l.href ? "text-teal" : "text-white"}`}
              >
                {l.label}
              </a>
            ))}
            {routeLinks.map((l) => (
              <Link key={l.href} to={l.href} className="border-b border-white/5 py-4 font-display text-xl text-white">
                {l.label}
              </Link>
            ))}
            <div className="flex justify-center pt-4">
              <div className="flex items-center rounded-full border border-white/15 bg-white/8 px-3 py-1">
                <LanguageToggle />
              </div>
            </div>
            <a
              href={sectionHref("#hablemos")}
              onClick={(e) => handleAnchorClick(e, "#hablemos")}
              className="mt-4 inline-flex items-center justify-center rounded-full bg-teal px-5 py-3 font-medium text-navy-deep"
            >
              {c.cta}
            </a>
          </nav>
        </div>
      )}
    </>
  );
};

export default memo(Navigation);
