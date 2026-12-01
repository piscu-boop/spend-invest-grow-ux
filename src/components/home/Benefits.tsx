import { FadeUp } from "@/components/site/Reveal";
import { useLanguage } from "@/contexts/LanguageContext";
import { Eyebrow, SectionTitle } from "./primitives";

const content = {
  es: {
    eyebrow: "Todos se benefician",
    title: "Un estándar donde todo el sistema se beneficia.",
    items: [
      { title: "Personas", body: "Invierten sin ahorros previos, con la misma plata con la que pagan. Sin redondeos ni aportes extra. Más poder de compra." },
      { title: "Bancos", body: "Vuelven a ser el medio de pago que su cliente elige. Los fondos se quedan en el banco. Una nueva línea de ingresos, con unit economics de crédito y sin riesgo de crédito." },
      { title: "Redes de pago", body: "Más volumen transaccional y un nuevo motivo para elegir la tarjeta frente a las transferencias." },
      { title: "Comercios y adquirentes", body: "Los comercios cobran como siempre." },
    ],
  },
  en: {
    eyebrow: "Everyone benefits",
    title: "A standard where the whole system benefits.",
    items: [
      { title: "People", body: "They invest without prior savings, with the same money they pay with. No round-ups, no extra contributions. More purchasing power." },
      { title: "Banks", body: "They become the payment method their customers choose again. Funds stay in the bank. A new revenue line, with credit unit economics and no credit risk." },
      { title: "Payment networks", body: "More transaction volume and a new reason to choose the card over transfers." },
      { title: "Merchants and acquirers", body: "Merchants get paid as always." },
    ],
  },
};

export function Benefits() {
  const { language } = useLanguage();
  const c = content[language];

  return (
    <section id="beneficios" className="border-y border-ic-line bg-ic-surface px-6 py-[120px]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-14">
        <div className="flex max-w-[760px] flex-col gap-5">
          <FadeUp><Eyebrow>{c.eyebrow}</Eyebrow></FadeUp>
          <FadeUp delay={0.05}><SectionTitle>{c.title}</SectionTitle></FadeUp>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {c.items.map((item, i) => (
            <FadeUp key={item.title} delay={0.05 * i} className="h-full">
              <div className="flex h-full flex-col gap-3.5 rounded-[20px] border border-ic-line2 bg-ic-card p-8 transition hover:border-ic-teal/50">
                <span className="text-[13px] font-semibold text-ic-teal">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-[22px] font-medium text-white">{item.title}</h3>
                <p className="text-base leading-[1.6] text-ic-soft">{item.body}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
