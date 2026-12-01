import { useState, type FormEvent } from "react";
import { FadeUp } from "@/components/site/Reveal";
import { useLanguage } from "@/contexts/LanguageContext";
import { notifyWhenAvailable } from "@/lib/waitlist";

const content = {
  es: {
    title: "¿Querés invertir comprando?",
    body: "Invertí Comprando® llega a través de los bancos. Dejanos tu email y tu banco, y te avisamos cuando esté disponible en el tuyo.",
    emailLabel: "Tu email",
    emailPh: "tu@email.com",
    bankLabel: "Tu banco",
    bankPh: "¿Cuál es tu banco?",
    cta: "Avisame",
    sending: "Enviando…",
    success: "¡Listo! Te avisamos cuando Invertí Comprando® llegue a tu banco.",
    error: "No pudimos registrar tus datos. Probá de nuevo más tarde.",
    required: "Completá tu email y tu banco.",
  },
  en: {
    title: "Want to invest by spending?",
    body: "Invertí Comprando® comes through banks. Leave us your email and your bank, and we'll let you know when it's available at yours.",
    emailLabel: "Your email",
    emailPh: "you@email.com",
    bankLabel: "Your bank",
    bankPh: "What's your bank?",
    cta: "Notify me",
    sending: "Sending…",
    success: "Done! We'll let you know when Invertí Comprando® reaches your bank.",
    error: "We couldn't save your details. Please try again later.",
    required: "Please enter your email and your bank.",
  },
};

const inputCls =
  "min-h-[52px] rounded-full border border-ic-edge bg-ic-bg px-5 text-base text-white placeholder:text-ic-subtle outline-none transition focus:border-ic-teal focus:ring-2 focus:ring-ic-teal/20";

export function People() {
  const { language } = useLanguage();
  const c = content[language];
  const [email, setEmail] = useState("");
  const [bank, setBank] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim() || !bank.trim()) {
      setError(c.required);
      setStatus("error");
      return;
    }
    setStatus("sending");
    setError("");
    const res = await notifyWhenAvailable(email.trim(), bank.trim());
    if (res.ok) {
      setStatus("done");
    } else {
      setError(c.error);
      setStatus("error");
    }
  }

  return (
    <section id="personas" className="bg-ic-bg px-6 py-[120px]">
      <FadeUp>
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-10 rounded-[28px] border border-ic-line2 bg-ic-surface p-[clamp(32px,5vw,64px)]">
          <div className="flex flex-[1_1_420px] flex-col gap-4">
            <h2 className="font-display font-medium text-white text-[clamp(26px,3.2vw,40px)]">{c.title}</h2>
            <p className="text-lg leading-[1.6] text-ic-soft">{c.body}</p>
          </div>

          {status === "done" ? (
            <p role="status" className="flex-[1_1_360px] rounded-2xl border border-ic-teal/50 bg-ic-teal-bg px-6 py-5 text-base text-white">
              {c.success}
            </p>
          ) : (
            <form onSubmit={onSubmit} noValidate className="flex flex-[1_1_360px] flex-wrap gap-3">
              <label htmlFor="home-mail" className="sr-only">{c.emailLabel}</label>
              <input
                id="home-mail"
                type="email"
                autoComplete="email"
                required
                placeholder={c.emailPh}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`${inputCls} basis-full`}
              />
              <label htmlFor="home-bank" className="sr-only">{c.bankLabel}</label>
              <input
                id="home-bank"
                type="text"
                required
                placeholder={c.bankPh}
                value={bank}
                onChange={(e) => setBank(e.target.value)}
                className={`${inputCls} min-w-0 flex-[1_1_220px]`}
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="min-h-[52px] flex-[1_0_auto] rounded-full bg-ic-teal px-7 text-base font-semibold text-ic-ink transition hover:bg-ic-teal-hover disabled:opacity-60 sm:flex-none"
              >
                {status === "sending" ? c.sending : c.cta}
              </button>
              {status === "error" && (
                <p role="alert" className="basis-full pl-5 text-sm text-red-300">{error}</p>
              )}
            </form>
          )}
        </div>
      </FadeUp>
    </section>
  );
}
