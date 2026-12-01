import { FadeUp } from "@/components/site/Reveal";
import { useLanguage } from "@/contexts/LanguageContext";
import { Eyebrow, btnPrimary } from "./primitives";

const content = {
  es: {
    eyebrow: "Hablemos",
    title: "El estándar se construye con quienes mueven los pagos.",
    body: "Si sos banco, red de pagos o adquirente, hablemos.",
    cta: "Agendar reunión",
  },
  en: {
    eyebrow: "Let's talk",
    title: "The standard is built with those who move payments.",
    body: "If you're a bank, payment network or acquirer, let's talk.",
    cta: "Book a meeting",
  },
};

export function LetsTalk() {
  const { language } = useLanguage();
  const c = content[language];

  return (
    <section
      id="hablemos"
      className="relative border-t border-ic-teal px-6 py-[140px]"
      style={{ background: "radial-gradient(900px 480px at 50% 60%, rgba(47,224,164,0.14), transparent 70%), #060B18" }}
    >
      {/* Ancla legacy: links externos a /#contacto siguen funcionando */}
      <span id="contacto" className="absolute top-0" aria-hidden />
      <div className="mx-auto flex max-w-[900px] flex-col items-center gap-6 text-center">
        <FadeUp><Eyebrow tone="gold">{c.eyebrow}</Eyebrow></FadeUp>
        <FadeUp delay={0.05}>
          <h2 className="text-balance font-display font-medium leading-[1.15] text-white text-[clamp(30px,4.4vw,56px)]">{c.title}</h2>
        </FadeUp>
        <FadeUp delay={0.1}><p className="text-lg text-ic-soft md:text-xl">{c.body}</p></FadeUp>
        <FadeUp delay={0.15}>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3.5">
            <a href="https://calendly.com/uxcapital" target="_blank" rel="noopener noreferrer" className={btnPrimary}>
              {c.cta}
            </a>
            <a href="mailto:info@uxcapital.la" className="px-3 text-base text-ic-teal hover:text-ic-teal-hover">
              info@uxcapital.la
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
