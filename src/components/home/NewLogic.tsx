import { useEffect, useRef, useState } from "react";
import { FadeUp } from "@/components/site/Reveal";
import { useLanguage } from "@/contexts/LanguageContext";
import { Eyebrow } from "./primitives";

const content = {
  es: {
    eyebrow: "Una nueva lógica",
    title: ["Pagos e inversiones siempre corrieron en paralelo.", "Ahora corren juntos."],
    videoLabel: "Animación de UX: dos líneas, una verde (Inversiones) y una blanca (Pagos), corren en paralelo hasta cruzarse y formar el logo UX.",
  },
  en: {
    eyebrow: "A new logic",
    title: ["Payments and investments always ran in parallel.", "Now they run together."],
    videoLabel: "UX animation: two lines, one green (Investments) and one white (Payments), run in parallel until they cross and form the UX logo.",
  },
};

/**
 * Video de la animación UX. Sin audio, en loop; sólo se reproduce mientras
 * está en pantalla (ahorra CPU y datos en mobile). Con prefers-reduced-motion
 * no arranca solo: queda la portada con controles.
 */
function UxAnimation({ label }: { label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduced) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <video
      ref={ref}
      className="mx-auto block aspect-video rounded-[24px] border border-ic-line2 bg-ic-surface object-cover"
      // Alto máximo = pantalla menos el nav y un margen, para que el cuadro entre entero.
      style={{ width: "min(100%, 1000px, calc((100svh - 200px) * 16 / 9))" }}
      poster="/videos/animacion-ux-poster.jpg?v=2"
      muted
      loop
      playsInline
      preload="metadata"
      controls={reduced}
      aria-label={label}
    >
      <source src="/videos/animacion-ux.webm?v=2" type="video/webm" />
      <source src="/videos/animacion-ux.mp4?v=2" type="video/mp4" />
    </video>
  );
}

export function NewLogic() {
  const { language } = useLanguage();
  const c = content[language];

  return (
    <section className="border-t border-ic-line bg-ic-bg px-6 py-[120px]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-14">
        <div className="flex flex-col gap-6">
          <FadeUp><Eyebrow>{c.eyebrow}</Eyebrow></FadeUp>
          <FadeUp delay={0.05}>
            {/* Primera frase en una sola línea desde tablet; en mobile puede cortar */}
            <h2 className="font-display font-medium leading-[1.25] tracking-[-0.01em] text-white text-[clamp(22px,2.55vw,36px)]">
              <span className="md:whitespace-nowrap">{c.title[0]}</span>
              <br />
              {c.title[1]}
            </h2>
          </FadeUp>
        </div>
        <FadeUp delay={0.1}>
          <UxAnimation label={c.videoLabel} />
        </FadeUp>
      </div>
    </section>
  );
}
