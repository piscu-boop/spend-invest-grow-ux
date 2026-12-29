/**
 * Envío de postulaciones de /careers al Google Apps Script que las guarda en
 * una planilla y avisa por mail. Código e instalación: serverless/careers/.
 *
 * La URL va acá y no sólo en una variable de entorno porque el sitio se compila
 * a mano: si faltara el .env al compilar, las postulaciones se perderían. No es
 * secreta (la waitlist hace lo mismo, ver waitlist.ts).
 */
const CAREERS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxU1-ivIpZAoWqZMT3yoNhItiFXJLX5258ljauVL0bIRYwtXVw1Hte7RUA9nRBkqRU1Cw/exec";

const SCRIPT_URL = (import.meta.env.VITE_CAREERS_SCRIPT_URL as string | undefined) || CAREERS_SCRIPT_URL;

export const MAX_CV_BYTES = 5 * 1024 * 1024;

/** Versión del texto de consentimiento del formulario: cambiarla si cambia el texto. */
const CONSENT_VERSION = "careers-v1";

export interface Application {
  puesto: string;
  nombre: string;
  email: string;
  linkedin: string;
  mensaje: string;
  cv: File | null;
  /** Campo trampa para bots: una persona nunca lo completa. */
  website: string;
}

function toBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export async function sendApplication(application: Application): Promise<{ ok: boolean; reason?: string }> {
  if (!SCRIPT_URL) {
    console.error("[careersApi] Falta CAREERS_SCRIPT_URL: la postulación no se envió.");
    return { ok: false, reason: "missing_script_url" };
  }
  try {
    const cv = application.cv ? await toBase64(application.cv) : "";
    const res = await fetch(SCRIPT_URL, {
      method: "POST",
      // text/plain evita el preflight CORS, que Apps Script no responde.
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...application, cv, consentimiento: true, consentimientoVersion: CONSENT_VERSION }),
    });
    return await res.json();
  } catch (err) {
    console.error("[careersApi] Error enviando la postulación:", err);
    return { ok: false, reason: "network_error" };
  }
}
