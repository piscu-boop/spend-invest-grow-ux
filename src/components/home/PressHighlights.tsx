import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { FadeUp } from "@/components/site/Reveal";
import { useLanguage } from "@/contexts/LanguageContext";
import { Eyebrow } from "./primitives";

const ARTICLES = [
  {
    media: "La Voz del Interior",
    date: "13/12/2025",
    headline: { es: "Creadores del pago con inversión: la innovación cordobesa", en: "Creators of payments with investment: the Córdoba innovation" },
    link: "https://www.lavoz.com.ar/negocios/creadores-del-pago-con-inversion-la-innovacion-cordobesa-que-transforma-las-compras-en-ganancias/",
  },
  {
    media: "Cadena 3",
    date: "15/12/2025",
    headline: { es: "Fintech premiada en Silicon Valley", en: "Fintech awarded in Silicon Valley" },
    link: "https://www.cadena3.com/noticia/tecnologia/empresa-cordobesa-presento-una-tecnologia-que-transforma-consumo-en-inversion_498101",
  },
  {
    media: "InfoNegocios",
    date: "16/12/2025",
    headline: { es: "Rompiendo la lógica de pagos", en: "Breaking the logic of payments" },
    link: "https://infonegocios.info/nota-principal/ux-capital-la-fintech-cordobesa-que-viene-a-romper-la-logica-de-los-pagos-y-convertir-cada-compra-en-inversion",
  },
  {
    media: "EconomixTV",
    date: "18/12/2025",
    headline: { es: "Una tecnología que convierte las compras cotidianas en inversión", en: "A technology that turns everyday purchases into investment" },
    link: "https://economixtv.com/noticia/ux-capital-presento-una-tecnologia-que-convierte-las-compras-cotidianas-en-inversion-automatica/",
  },
];

const content = {
  es: { eyebrow: "Prensa", title: "De Córdoba al mundo: el origen del estándar.", all: "Ver todas las notas" },
  en: { eyebrow: "Press", title: "From Córdoba to the world: the origin of the standard.", all: "See all coverage" },
};

export function PressHighlights() {
  const { language } = useLanguage();
  const c = content[language];

  return (
    <section id="prensa" className="border-t border-ic-line bg-ic-surface px-6 py-[100px]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <FadeUp><Eyebrow>{c.eyebrow}</Eyebrow></FadeUp>
            <FadeUp delay={0.05}>
              <h2 className="text-balance font-display font-medium text-white text-[clamp(26px,3.2vw,40px)]">{c.title}</h2>
            </FadeUp>
          </div>
          <Link to="/press" className="inline-flex items-center gap-1.5 text-[15px] font-medium text-ic-teal hover:text-ic-teal-hover">
            {c.all} <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ARTICLES.map((a, i) => (
            <FadeUp key={a.media} delay={0.05 * i} className="h-full">
              <a
                href={a.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col gap-2.5 rounded-2xl border border-ic-line2 bg-ic-card p-[26px] text-ic-text transition hover:border-ic-teal/60 hover:text-ic-text"
              >
                <span className="text-[13px] font-semibold text-ic-teal">{a.media}</span>
                <span className="flex-1 text-base leading-[1.5]">{a.headline[language]}</span>
                <span className="flex items-center justify-between text-[13px] text-ic-muted">
                  {a.date}
                  <ArrowUpRight className="h-4 w-4 opacity-0 transition group-hover:opacity-100 group-hover:text-ic-teal" />
                </span>
              </a>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
