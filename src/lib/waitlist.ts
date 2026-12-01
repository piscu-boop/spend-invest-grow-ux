/**
 * Endpoint del Google Apps Script de la lista de espera (el mismo que usa
 * BetaModal). Acepta GET con query params y responde { ok, message? }.
 */
export const WAITLIST_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyFReSgYv7uWtrgRK-T9RqLuSrLKW78GqIKeUXO9Efk6LBWIXDHD5l0DAs44KIDt5orFg/exec";

/**
 * Alta desde el formulario "¿Querés invertir comprando?" de la home: sólo
 * email + banco. Va al mismo script con `source=home-avisame` para poder
 * distinguir estas altas de las del modal.
 */
export async function notifyWhenAvailable(email: string, bank: string): Promise<{ ok: boolean; message?: string }> {
  const params = new URLSearchParams({ action: "register", email, bank, source: "home-avisame" });
  try {
    const res = await fetch(`${WAITLIST_SCRIPT_URL}?${params.toString()}`);
    return await res.json();
  } catch (err) {
    console.error("[waitlist] Error enviando el alta:", err);
    return { ok: false, message: "network_error" };
  }
}
