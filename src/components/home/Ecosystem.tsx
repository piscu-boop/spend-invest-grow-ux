import { FadeUp } from "@/components/site/Reveal";
import { useLanguage } from "@/contexts/LanguageContext";
import { Eyebrow } from "./primitives";

const LOGOS = [
  { name: "Draper University", src: "/lovable-uploads/logo-draperU.png" },
  { name: "Endeavor", src: "/lovable-uploads/logo-endeavor-hit.svg" },
  { name: "Delta Asset Management", src: "/lovable-uploads/logo-delta.png" },
];

const content = { es: { eyebrow: "Ecosistema" }, en: { eyebrow: "Ecosystem" } };

export function Ecosystem() {
  const { language } = useLanguage();

  return (
    <section id="partners" className="border-t border-ic-line bg-ic-bg px-6 py-20">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-10">
        <FadeUp><Eyebrow tone="muted">{content[language].eyebrow}</Eyebrow></FadeUp>
        <div className="grid w-full max-w-[960px] grid-cols-1 gap-5 sm:grid-cols-3">
          {LOGOS.map((logo, i) => (
            <FadeUp key={logo.name} delay={0.05 * i} className="h-full">
              <div className="flex h-full items-center justify-center rounded-2xl border border-ic-line px-6 py-8 text-center">
                <div className="flex h-14 items-center justify-center">
                  {/* Logos en blanco para que convivan sobre el fondo oscuro */}
                  <img
                    src={logo.src}
                    alt={logo.name}
                    loading="lazy"
                    className="h-auto max-h-12 w-auto max-w-[170px] object-contain brightness-0 invert"
                  />
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
