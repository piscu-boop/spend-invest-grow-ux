import { ChevronLeft } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ApplicationForm } from "@/components/careers/ApplicationForm";
import { btnPrimary, SectionTitle } from "@/components/home/primitives";
import { useLanguage } from "@/contexts/LanguageContext";
import { JOBS, type Job } from "@/data/jobs";
import { usePageTitle } from "@/hooks/usePageTitle";

const content = {
  es: { back: "Todos los puestos", apply: "Postularme", formTitle: "Postulate" },
  en: { back: "All roles", apply: "Apply", formTitle: "Apply" },
};

const JobDetail: React.FC<{ job: Job }> = ({ job }) => {
  const { language } = useLanguage();
  const c = content[language];
  const j = job[language];
  usePageTitle(`${j.title} — UX Capital`);

  return (
    <div className="min-h-screen bg-ic-bg font-sans text-ic-text">
      <Navigation />

      <main className="px-6 pb-24 pt-28 md:pt-36">
        <div className="mx-auto max-w-[1200px]">
          <Link to="/careers" className="inline-flex items-center gap-1 text-sm text-ic-muted transition-colors hover:text-ic-teal">
            <ChevronLeft className="h-4 w-4" aria-hidden />
            {c.back}
          </Link>

          <header className="mt-8 flex flex-col items-start gap-5 border-b border-ic-line3 pb-10">
            <SectionTitle as="h1" className="max-w-4xl">{j.title}</SectionTitle>
            <p className="text-base text-ic-muted">{j.tags.join(" · ")}</p>
            <a href="#postularme" className={`${btnPrimary} lg:hidden`}>{c.apply}</a>
          </header>

          <div className="mt-12 grid gap-16 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-20">
            <article className="flex flex-col gap-10">
              <div className="flex flex-col gap-4 text-lg leading-[1.7] text-ic-soft">
                {j.intro.map((p) => <p key={p}>{p}</p>)}
              </div>
              {j.sections.map((s) => (
                <section key={s.heading}>
                  <h2 className="font-display text-2xl font-medium text-white">{s.heading}</h2>
                  <ul className="mt-4 flex list-disc flex-col gap-3 pl-5 text-base leading-[1.7] text-ic-soft marker:text-ic-teal">
                    {s.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </section>
              ))}
              <p className="border-t border-ic-line3 pt-8 text-base leading-[1.7] text-ic-soft">{j.process}</p>
            </article>

            <aside id="postularme" className="scroll-mt-24">
              <div className="rounded-[28px] border border-ic-line2 bg-ic-surface p-6 sm:p-8">
                <h2 className="mb-6 font-display text-2xl font-medium text-white">{c.formTitle}</h2>
                <ApplicationForm jobTitle={job.es.title} question={j.question} />
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

const CareersJob: React.FC = () => {
  const { slug } = useParams();
  const job = JOBS.find((j) => j.slug === slug);
  // Puesto cerrado o link viejo: se muestra el listado en vez de un error.
  return job ? <JobDetail key={job.slug} job={job} /> : <Navigate to="/careers" replace />;
};

export default CareersJob;
