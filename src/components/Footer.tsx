import { useLanguage } from "@/contexts/LanguageContext";

const QUICK_LINKS = {
  es: [
    { label: "El estándar", href: "/#estandar" },
    { label: "Beneficios", href: "/#beneficios" },
    { label: "Tecnología", href: "/#tecnologia" },
    { label: "UIMS", href: "/#uims" },
    { label: "Prensa", href: "/press" },
    { label: "UX Campus", href: "/campus" },
    { label: "Careers", href: "/careers" },
    { label: "Contacto", href: "/#hablemos" },
  ],
  en: [
    { label: "The standard", href: "/#estandar" },
    { label: "Benefits", href: "/#beneficios" },
    { label: "Technology", href: "/#tecnologia" },
    { label: "UIMS", href: "/#uims" },
    { label: "Press", href: "/press" },
    { label: "UX Campus", href: "/campus" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/#hablemos" },
  ],
};

const content = {
  es: {
    quickLinks: "Enlaces Rápidos",
    rights: "© 2026 UX Capital S.A.S. Todos los derechos reservados.",
  },
  en: {
    quickLinks: "Quick Links",
    rights: "© 2026 UX Capital S.A.S. All rights reserved.",
  },
};

const SOCIAL = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/uxcapital/posts/",
    icon: (
      <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
];

const Footer = () => {
  const { language } = useLanguage();
  const c = content[language];
  const quickLinks = QUICK_LINKS[language];

  return (
    <footer id="footer" className="border-t border-ic-line bg-ic-deep px-6 pb-10 pt-16">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10">
        <div className="flex flex-wrap justify-between gap-10">
          {/* Brand */}
          <div className="flex flex-col gap-1.5">
            <img src="/lovable-uploads/logo-capital.png" alt="UX Capital" className="h-12 w-auto self-start" />
            <a href="mailto:info@uxcapital.la" className="mt-3 text-[15px] text-ic-soft hover:text-ic-teal">
              info@uxcapital.la
            </a>
            <div className="mt-3 flex items-center gap-3">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-ic-line3 text-ic-soft transition-colors hover:border-ic-teal hover:text-ic-teal"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label={c.quickLinks} className="grid grid-cols-2 gap-x-12 gap-y-3 text-[15px]">
            {quickLinks.map((l) => (
              <a key={l.label} href={l.href} className="text-ic-soft transition-colors hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <p className="border-t border-ic-line pt-6 text-[13px] text-ic-subtle">{c.rights}</p>
      </div>
    </footer>
  );
};

export default Footer;
