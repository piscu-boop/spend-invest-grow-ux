import { FadeUp } from "@/components/site/Reveal";
import { useLanguage } from "@/contexts/LanguageContext";
import { Eyebrow } from "./primitives";

const content = {
  es: {
    eyebrow: "Soñamos con",
    title: "Millones de personas invirtiendo sin ahorros, mientras pagan desde su banco, con UX.",
  },
  en: {
    eyebrow: "We dream of",
    title: "Millions of people investing without savings, while they pay from their bank, with UX.",
  },
};

export function Dream() {
  const { language } = useLanguage();
  const c = content[language];

  return (
    <section
      className="px-6 py-[140px]"
      style={{ background: "radial-gradient(800px 420px at 50% 50%, rgba(59,130,246,0.18), transparent 70%), #060B18" }}
    >
      <div className="mx-auto flex max-w-[920px] flex-col items-center gap-7 text-center">
        <FadeUp><Eyebrow tone="gold">{c.eyebrow}</Eyebrow></FadeUp>
        <FadeUp delay={0.05}>
          <h2 className="text-balance font-display font-medium leading-[1.18] text-white text-[clamp(30px,4.4vw,56px)]">{c.title}</h2>
        </FadeUp>
      </div>
    </section>
  );
}
