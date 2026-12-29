import { useEffect, useRef, useState, type FormEvent } from "react";
import { FileText, Upload, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { track } from "@/lib/analytics";
import { MAX_CV_BYTES, sendApplication } from "@/lib/careersApi";
import { btnPrimary } from "@/components/home/primitives";

const CONTACT_EMAIL = "info@uxcapital.la";

const content = {
  es: {
    name: "Nombre y apellido",
    email: "Email",
    profileHint: "Dejanos tu CV, tu LinkedIn o los dos.",
    cv: "CV en PDF, hasta 5 MB",
    cvPick: "Subir CV",
    cvRemove: "Quitar CV",
    linkedinPh: "linkedin.com/in/tu-perfil",
    message: "Contanos sobre vos",
    optional: "opcional",
    consent:
      "Acepto que UX Capital S.A.S. guarde estos datos para evaluar mi perfil en esta búsqueda y en otras futuras. Puedo pedir acceder a ellos, corregirlos o borrarlos escribiendo a ",
    submit: "Enviar postulación",
    sending: "Enviando…",
    doneTitle: "¡Gracias por postularte!",
    doneBody: "Recibimos tus datos. Si tu perfil encaja con lo que buscamos, te escribimos por mail.",
    failed: "No pudimos enviar tu postulación. Probá de nuevo o escribinos a ",
    errors: {
      name: "Escribí tu nombre y apellido.",
      email: "Revisá el email: parece incompleto.",
      cvType: "El CV tiene que ser un PDF.",
      cvSize: "El PDF pesa más de 5 MB. Subí una versión más liviana.",
      linkedin: "Pegá el link de tu perfil, por ejemplo linkedin.com/in/tu-perfil.",
      profile: "Subí tu CV o dejanos tu LinkedIn.",
      consent: "Necesitamos tu aceptación para guardar los datos.",
    },
  },
  en: {
    name: "Full name",
    email: "Email",
    profileHint: "Leave us your CV, your LinkedIn, or both.",
    cv: "CV as a PDF, up to 5 MB",
    cvPick: "Upload CV",
    cvRemove: "Remove CV",
    linkedinPh: "linkedin.com/in/your-profile",
    message: "Tell us about yourself",
    optional: "optional",
    consent:
      "I agree that UX Capital S.A.S. may store this data to assess my profile for this and future openings. I can ask to access, correct or delete it by writing to ",
    submit: "Send application",
    sending: "Sending…",
    doneTitle: "Thanks for applying!",
    doneBody: "We've received your details. If your profile matches what we're looking for, we'll email you.",
    failed: "We couldn't send your application. Try again or write to us at ",
    errors: {
      name: "Enter your full name.",
      email: "Check your email: it looks incomplete.",
      cvType: "Your CV must be a PDF.",
      cvSize: "The PDF is larger than 5 MB. Upload a lighter version.",
      linkedin: "Paste your profile link, for example linkedin.com/in/your-profile.",
      profile: "Upload your CV or leave us your LinkedIn.",
      consent: "We need your consent to store your data.",
    },
  },
};

type Field = "name" | "email" | "cv" | "linkedin" | "consent";
type ErrorKey = keyof (typeof content)["es"]["errors"];

// Mismas reglas que serverless/careers/Code.gs, que es la validación que protege.
const EMAIL_REGEX = /^[^\s@,;:<>()"\\]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
const LINKEDIN_REGEX = /^https:\/\/([a-z]{2,3}\.)?linkedin\.com\/(in|pub)\/[^\s<>"']+$/i;

/** Acepta el link como lo pega la gente: con o sin https:// y www. */
function normalizeLinkedin(value: string): string {
  const v = value.trim();
  return v ? `https://${v.replace(/^https?:\/\//i, "")}` : "";
}

const labelCls = "text-sm font-medium text-ic-soft";
const inputCls =
  "w-full rounded-xl border border-ic-edge bg-ic-bg px-4 py-3 text-base text-white placeholder:text-ic-subtle outline-none transition focus:border-ic-teal focus:ring-2 focus:ring-ic-teal/20 aria-[invalid=true]:border-red-400";

interface ApplicationFormProps {
  /** Nombre del puesto como queda en la planilla (siempre en español). */
  jobTitle: string;
  /** Pregunta puntual del puesto; sin ella se usa una genérica. */
  question?: string;
}

export function ApplicationForm({ jobTitle, question }: ApplicationFormProps) {
  const { language } = useLanguage();
  const c = content[language];
  const formRef = useRef<HTMLFormElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [message, setMessage] = useState("");
  const [cv, setCv] = useState<File | null>(null);
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Partial<Record<Field, ErrorKey>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "failed">("idle");

  // La confirmación es mucho más baja que el formulario: sin esto queda fuera de pantalla.
  useEffect(() => {
    if (status === "done") doneRef.current?.scrollIntoView({ block: "center" });
  }, [status]);

  const clearError = (...fields: Field[]) =>
    setErrors((prev) => {
      const next = { ...prev };
      fields.forEach((f) => delete next[f]);
      return next;
    });

  function pickCv(file: File | undefined) {
    if (fileRef.current) fileRef.current.value = "";
    if (!file) return;
    if (!/\.pdf$/i.test(file.name)) return setErrors((e) => ({ ...e, cv: "cvType" }));
    if (file.size > MAX_CV_BYTES) return setErrors((e) => ({ ...e, cv: "cvSize" }));
    setCv(file);
    clearError("cv");
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;

    const linkedinUrl = normalizeLinkedin(linkedin);
    const found: Partial<Record<Field, ErrorKey>> = {};
    if (!name.trim()) found.name = "name";
    if (!EMAIL_REGEX.test(email.trim())) found.email = "email";
    if (linkedinUrl && !LINKEDIN_REGEX.test(linkedinUrl)) found.linkedin = "linkedin";
    if (!cv && !linkedinUrl) found.cv = "profile";
    if (!consent) found.consent = "consent";
    setErrors(found);

    const first = (["name", "email", "cv", "linkedin", "consent"] as Field[]).find((f) => found[f]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    const res = await sendApplication({
      puesto: jobTitle,
      nombre: name.trim(),
      email: email.trim(),
      linkedin: linkedinUrl,
      mensaje: message.trim(),
      cv,
      website,
    });
    if (res.ok) track("careers_application_sent", { puesto: jobTitle });
    setStatus(res.ok ? "done" : "failed");
  }

  const errorText = (field: Field) =>
    errors[field] && (
      <p id={`career-${field}-error`} className="text-sm text-red-300">
        {c.errors[errors[field]!]}
      </p>
    );
  const errorProps = (field: Field) => ({
    "data-field": field,
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `career-${field}-error` : undefined,
  });
  const contactLink = (
    <a href={`mailto:${CONTACT_EMAIL}`} className="text-ic-teal underline hover:text-ic-teal-hover">
      {CONTACT_EMAIL}
    </a>
  );

  if (status === "done") {
    return (
      <div ref={doneRef} role="status" className="rounded-2xl border border-ic-teal/50 bg-ic-teal-bg p-6">
        <p className="font-display text-xl font-medium text-white">{c.doneTitle}</p>
        <p className="mt-2 text-base leading-relaxed text-ic-soft">{c.doneBody}</p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <label htmlFor="career-name" className={labelCls}>{c.name}</label>
        <input
          id="career-name"
          type="text"
          autoComplete="name"
          maxLength={120}
          value={name}
          onChange={(e) => { setName(e.target.value); clearError("name"); }}
          className={inputCls}
          {...errorProps("name")}
        />
        {errorText("name")}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="career-email" className={labelCls}>{c.email}</label>
        <input
          id="career-email"
          type="email"
          autoComplete="email"
          maxLength={254}
          value={email}
          onChange={(e) => { setEmail(e.target.value); clearError("email"); }}
          className={inputCls}
          {...errorProps("email")}
        />
        {errorText("email")}
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className={`${labelCls} mb-3`}>{c.profileHint}</legend>

        <input
          ref={fileRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          tabIndex={-1}
          aria-label={c.cvPick}
          onChange={(e) => pickCv(e.target.files?.[0])}
        />
        {cv ? (
          <div className="flex min-h-[52px] items-center gap-3 rounded-xl border border-ic-teal/50 bg-ic-teal-bg px-4">
            <FileText className="h-5 w-5 shrink-0 text-ic-teal" aria-hidden />
            <span className="min-w-0 flex-1 truncate text-base text-white">{cv.name}</span>
            <button
              type="button"
              onClick={() => setCv(null)}
              aria-label={c.cvRemove}
              className="-mr-2 flex h-11 w-11 items-center justify-center text-ic-soft hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); pickCv(e.dataTransfer.files[0]); }}
            className="flex min-h-[72px] items-center gap-4 rounded-xl border border-dashed border-ic-edge bg-ic-bg px-4 text-left outline-none transition hover:border-ic-teal focus-visible:border-ic-teal focus-visible:ring-2 focus-visible:ring-ic-teal/20 aria-[invalid=true]:border-red-400"
            {...errorProps("cv")}
          >
            <Upload className="h-5 w-5 shrink-0 text-ic-teal" aria-hidden />
            <span className="flex flex-col">
              <span className="text-base font-medium text-white">{c.cvPick}</span>
              <span className="text-sm text-ic-muted">{c.cv}</span>
            </span>
          </button>
        )}
        {errorText("cv")}

        <input
          type="url"
          inputMode="url"
          aria-label="LinkedIn"
          placeholder={c.linkedinPh}
          maxLength={300}
          value={linkedin}
          onChange={(e) => { setLinkedin(e.target.value); clearError("linkedin", "cv"); }}
          className={inputCls}
          {...errorProps("linkedin")}
        />
        {errorText("linkedin")}
      </fieldset>

      <div className="flex flex-col gap-2">
        <label htmlFor="career-message" className={labelCls}>
          {question ?? c.message} <span className="text-ic-subtle">({c.optional})</span>
        </label>
        <textarea
          id="career-message"
          rows={4}
          maxLength={2000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${inputCls} resize-y`}
        />
      </div>

      {/* Campo trampa para bots: fuera de pantalla y fuera del orden de tabulación. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="absolute left-[-9999px] h-px w-px"
      />

      <div className="flex flex-col gap-2">
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ic-muted">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => { setConsent(e.target.checked); clearError("consent"); }}
            className="mt-1 h-4 w-4 shrink-0 accent-ic-teal"
            {...errorProps("consent")}
          />
          <span>{c.consent}{contactLink}.</span>
        </label>
        {errorText("consent")}
      </div>

      <button type="submit" disabled={status === "sending"} className={`${btnPrimary} disabled:opacity-60`}>
        {status === "sending" ? c.sending : c.submit}
      </button>
      {status === "failed" && (
        <p role="alert" className="text-sm leading-relaxed text-red-300">{c.failed}{contactLink}.</p>
      )}
    </form>
  );
}
