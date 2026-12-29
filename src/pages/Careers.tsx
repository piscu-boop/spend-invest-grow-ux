import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ApplicationForm } from "@/components/careers/ApplicationForm";
import { Eyebrow, SectionTitle } from "@/components/home/primitives";
import { FadeUp } from "@/components/site/Reveal";
import { useLanguage } from "@/contexts/LanguageContext";
import { JOBS } from "@/data/jobs";
import { usePageTitle } from "@/hooks/usePageTitle";

const content = {
  es: {
    title: "Construí con nosotros el estándar para invertir comprando.",
    body: "Somos un equipo chico, con autonomía real y trato directo entre quienes deciden y quienes construyen.",
    openings: "Puestos abiertos",
    none: "Hoy no tenemos puestos abiertos. Dejanos tu perfil y te escribimos cuando surja uno para vos.",
    openTitle: "¿No ves tu puesto?",
    openBody: "Dejanos tu perfil igual. Lo tenemos en cuenta para las próximas búsquedas.",
  },
  en: {
    title: "Build the standard for investing by spending with us.",
    body: "We're a small team, with real autonomy and direct contact between those who decide and those who build.",
    openings: "Open roles",
    none: "We have no open roles today. Leave us your profile and we'll write when one fits you.",
    openTitle: "Don't see your role?",
    openBody: "Leave us your profile anyway. We'll consider it for upcoming openings.",
  },
};

const Careers: React.FC = () => {
  const { language } = useLanguage();
  const c = content[language];
  usePageTitle("Careers — UX Capital");

  return (
    <div className="min-h-screen bg-ic-bg font-sans text-ic-text">
      <Navigation />

      <main>
        <section className="px-6 pb-16 pt-32 md:pb-20 md:pt-44">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-6">
            <FadeUp><Eyebrow>Careers</Eyebrow></FadeUp>
            <FadeUp delay={0.05}>
              <SectionTitle as="h1" className="max-w-4xl">{c.title}</SectionTitle>
            </FadeUp>
            <FadeUp delay={0.1}>
              <p className="max-w-2xl text-lg leading-[1.6] text-ic-soft md:text-xl">{c.body}</p>
            </FadeUp>
          </div>
        </section>

        <section className="px-6 pb-24">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="font-display text-2xl font-medium text-white">{c.openings}</h2>
            {JOBS.length === 0 ? (
              <p className="mt-6 text-lg text-ic-soft">{c.none}</p>
            ) : (
              <ul className="mt-6 border-t border-ic-line3">
                {JOBS.map((job) => (
                  <li key={job.slug} className="border-b border-ic-line3">
                    <Link
                      to={`/careers/${job.slug}`}
                      className="group flex items-center justify-between gap-6 py-7"
                    >
                      <div className="flex flex-col gap-2">
                        <h3 className="font-display text-xl font-medium text-white transition-colors group-hover:text-ic-teal md:text-2xl">
                          {job[language].title}
                        </h3>
                        <p className="max-w-2xl text-base leading-relaxed text-ic-muted">{job[language].summary}</p>
                        <p className="text-sm text-ic-subtle">{job[language].tags.join(" · ")}</p>
                      </div>
                      <ArrowRight
                        className="h-6 w-6 shrink-0 text-ic-teal transition-transform group-hover:translate-x-1"
                        aria-hidden
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section className="border-t border-ic-line bg-ic-surface px-6 py-24">
          <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="flex flex-col gap-4">
              <SectionTitle>{c.openTitle}</SectionTitle>
              <p className="max-w-md text-lg leading-[1.6] text-ic-soft">{c.openBody}</p>
            </div>
            <ApplicationForm jobTitle="Postulación espontánea" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Careers;
