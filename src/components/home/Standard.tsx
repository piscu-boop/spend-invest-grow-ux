import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const content = {
  es: {
    eyebrow: "Tres formas de pagar",
    rails: [
      { word: "CRÉDITO", desc: "Pagás con plata prestada." },
      { word: "DÉBITO", desc: "Pagás con plata que se va." },
      { word: "INVERTÍ COMPRANDO®", desc: "Invertís sin ahorros, pagando." },
    ],
    closing: "El tercer riel",
    closingHighlight: " ya existe.",
  },
  en: {
    eyebrow: "Three ways to pay",
    rails: [
      { word: "CREDIT", desc: "You pay with borrowed money." },
      { word: "DEBIT", desc: "You pay with money that's gone." },
      { word: "INVERTÍ COMPRANDO®", desc: "You invest without savings, by paying." },
    ],
    closing: "The third rail",
    closingHighlight: " already exists.",
  },
};

// Scroll-progress windows (same choreography as the previous PaymentRails):
// each legacy rail reveals word → line → description, then both dim once
// the third rail lands.
const LEGACY_STARTS = [0, 0.25];
const DIM_RANGE = [0.6, 0.75];

// Grilla propia (no .rail-row) para que las tres filas compartan columnas y
// la palabra larga "INVERTÍ COMPRANDO®" no aplaste la línea.
const ROW =
  "grid grid-cols-1 items-center gap-y-3 md:grid-cols-[minmax(0,max-content)_minmax(48px,1fr)_220px] md:gap-x-8";
const WORD = "font-display font-medium leading-none text-[clamp(26px,3.4vw,48px)] md:whitespace-nowrap";

function LegacyRail({ progress, start, word, desc }: { progress: MotionValue<number>; start: number; word: string; desc: string }) {
  const wordOpacity = useTransform(progress, [start, start + 0.07], [0, 1]);
  const wordY = useTransform(progress, [start, start + 0.07], [24, 0]);
  const lineScale = useTransform(progress, [start + 0.07, start + 0.14], [0, 1]);
  const descOpacity = useTransform(progress, [start + 0.14, start + 0.2], [0, 1]);
  const rowOpacity = useTransform(progress, DIM_RANGE, [1, 0.6]);

  return (
    <motion.div className={ROW} style={{ opacity: rowOpacity }}>
      <motion.span className={`${WORD} text-ic-dim`} style={{ opacity: wordOpacity, y: wordY }}>
        {word}
      </motion.span>
      <motion.span className="block w-full h-px origin-left bg-ic-line3" style={{ scaleX: lineScale }} />
      <motion.span className="text-lg leading-[1.4] text-[#8E9BB6]" style={{ opacity: descOpacity }}>
        {desc}
      </motion.span>
    </motion.div>
  );
}

function UxRail({ progress, word, desc }: { progress: MotionValue<number>; word: string; desc: string }) {
  const wordOpacity = useTransform(progress, [0.5, 0.55], [0, 1]);
  const wordY = useTransform(progress, [0.5, 0.55], [24, 0]);
  const lineScale = useTransform(progress, [0.55, 0.6875], [0, 1]);
  const glowBlur = useTransform(progress, [0.6875, 0.72, 0.76], [0, 24, 0]);
  const glowSpread = useTransform(progress, [0.6875, 0.72, 0.76], [0, 5, 0]);
  const boxShadow = useMotionTemplate`0 0 ${glowBlur}px ${glowSpread}px rgba(47,224,164,0.45)`;
  const descOpacity = useTransform(progress, [0.69, 0.74], [0, 1]);

  return (
    <div className={ROW}>
      <motion.span className={`${WORD} text-white`} style={{ opacity: wordOpacity, y: wordY }}>
        {word}
      </motion.span>
      <motion.span className="block w-full h-[3px] origin-left rounded-full bg-ic-teal" style={{ scaleX: lineScale, boxShadow }} />
      <motion.span className="text-lg font-semibold leading-[1.4] text-white" style={{ opacity: descOpacity }}>
        {desc}
      </motion.span>
    </div>
  );
}

export function Standard() {
  const { language } = useLanguage();
  const c = content[language];
  const ref = useRef<HTMLElement>(null);
  // Manual progress instead of useScroll: framer's ScrollTimeline acceleration
  // drops the end value of partial-range opacity keyframes.
  const progress = useMotionValue(0);

  useEffect(() => {
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const range = rect.height - window.innerHeight;
      progress.set(range > 0 ? Math.min(1, Math.max(0, -rect.top / range)) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [progress]);

  const closingOpacity = useTransform(progress, [0.8, 1], [0, 1]);
  const [step, setStep] = useState(1);
  useMotionValueEvent(progress, "change", (p) => setStep(p < 0.25 ? 1 : p < 0.5 ? 2 : 3));
  const counter = ["01", "02", "03"].slice(0, step).join(" · ");

  return (
    <section ref={ref} id="estandar" className="relative h-[250vh] bg-ic-bg md:h-[300vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden px-6">
        <div className="w-full max-w-[1200px] rounded-[28px] border border-ic-line bg-ic-surface p-[clamp(28px,6vw,80px)]">
          <div className="flex items-center justify-between text-[13px] font-semibold uppercase tracking-[0.24em] text-ic-muted">
            <span>{c.eyebrow}</span>
            <span className="hidden md:inline">{counter}</span>
          </div>

          <div className="my-10 flex flex-col gap-8 md:my-12 md:gap-9">
            {LEGACY_STARTS.map((start, i) => (
              <LegacyRail key={c.rails[i].word} progress={progress} start={start} word={c.rails[i].word} desc={c.rails[i].desc} />
            ))}
            <UxRail progress={progress} word={c.rails[2].word} desc={c.rails[2].desc} />
          </div>

          <motion.p
            className="mt-4 font-display font-medium text-white text-[clamp(26px,3.4vw,44px)] md:mt-[72px]"
            style={{ opacity: closingOpacity }}
          >
            {c.closing}
            <span className="text-ic-teal">{c.closingHighlight}</span>
          </motion.p>
        </div>
      </div>
    </section>
  );
}
