/**
 * UX Capital — recepción de postulaciones de /careers (Google Apps Script).
 *
 * Cada postulación agrega una fila en una planilla de Google, guarda el CV en
 * una carpeta privada de Drive y avisa por mail con el CV adjunto. Mismo
 * esquema que serverless/campus-leads: el sitio es estático y no tiene
 * servidor propio.
 *
 * Instalación: ver README.md en esta carpeta.
 */

// Quién recibe el aviso de cada postulación (varios: separados por coma).
// Este repo es público: la copia instalada en Google puede tener otro mail. Si
// volvés a pegar este archivo, conservá el que está allá.
var AVISAR_A = "info@uxcapital.la";

var ENCABEZADOS = ["Fecha", "Estado", "Puesto", "Nombre", "Email", "LinkedIn", "CV", "Mensaje", "Notas", "Consentimiento"];
var ESTADOS = ["Nuevo", "En revisión", "Entrevista", "Oferta", "Contratado", "Descartado"];

var EMAIL_REGEX = /^[^\s@,;:<>()"\\]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
// Solo perfiles (/in/ o /pub/): linkedin.com también tiene links que redirigen a otros sitios.
var LINKEDIN_REGEX = /^https:\/\/([a-z]{2,3}\.)?linkedin\.com\/(in|pub)\/[^\s<>"']+$/i;
var MAX_CV_BYTES = 5 * 1024 * 1024;
// El endpoint es público: estos topes evitan que alguien llene la planilla o Drive.
var MAX_POR_HORA = 60;
var MAX_POR_DIA = 200;

/** Correr UNA vez a mano desde el editor: crea la planilla y la carpeta de CVs. */
function configurar() {
  var props = PropertiesService.getScriptProperties();

  if (!props.getProperty("PLANILLA_ID")) {
    var planilla = SpreadsheetApp.create("Postulaciones UX Capital");
    var hoja = planilla.getSheets()[0];
    hoja.setName("Postulaciones");
    hoja.appendRow(ENCABEZADOS);
    hoja.getRange(1, 1, 1, ENCABEZADOS.length).setFontWeight("bold");
    hoja.setFrozenRows(1);
    hoja.getRange("B2:B").setDataValidation(
      SpreadsheetApp.newDataValidation().requireValueInList(ESTADOS, true).build()
    );
    hoja.setColumnWidth(8, 420);
    props.setProperty("PLANILLA_ID", planilla.getId());
  }

  if (!props.getProperty("CARPETA_ID")) {
    props.setProperty("CARPETA_ID", DriveApp.createFolder("CVs — Postulaciones UX Capital").getId());
  }

  console.log("Planilla: " + SpreadsheetApp.openById(props.getProperty("PLANILLA_ID")).getUrl());
  console.log("Carpeta de CVs: " + DriveApp.getFolderById(props.getProperty("CARPETA_ID")).getUrl());
  console.log("Avisos a: " + AVISAR_A + " · mails disponibles hoy: " + MailApp.getRemainingDailyQuota());
}

function responder_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}

function rechazar_(reason) {
  return responder_({ ok: false, reason: reason });
}

/** Una sola línea, sin caracteres de control, con largo máximo. */
function linea_(valor, max) {
  return String(valor || "").replace(/[\x00-\x1f\x7f]+/g, " ").trim().slice(0, max);
}

/**
 * El apóstrofo inicial obliga a Sheets a tratar el valor como texto. Sin esto,
 * un nombre como "=IMPORTXML(...)" se ejecutaría como fórmula en la planilla.
 */
function celda_(valor) {
  return /^[=+\-@']/.test(valor) ? "'" + valor : valor;
}

/** Cuenta la postulación y dice si ya se pasó el tope de la hora o del día. */
function superaTope_() {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var props = PropertiesService.getScriptProperties();
    var hora = Math.floor(Date.now() / 3600000);
    var dia = Math.floor(hora / 24);
    var c = JSON.parse(props.getProperty("CONTADOR") || "{}");
    var enHora = c.hora === hora ? c.enHora : 0;
    var enDia = c.dia === dia ? c.enDia : 0;
    if (enHora >= MAX_POR_HORA || enDia >= MAX_POR_DIA) return true;
    props.setProperty("CONTADOR", JSON.stringify({ hora: hora, enHora: enHora + 1, dia: dia, enDia: enDia + 1 }));
    return false;
  } finally {
    lock.releaseLock();
  }
}

/** Devuelve el CV como blob, o null si no es un PDF válido de hasta 5 MB. */
function leerCv_(base64, nombre, puesto) {
  if (base64.length > Math.ceil(MAX_CV_BYTES / 3) * 4) return null;
  var bytes;
  try {
    bytes = Utilities.base64Decode(base64);
  } catch (err) {
    return null;
  }
  // Se mira el contenido, no la extensión: todo PDF empieza con "%PDF".
  if (bytes.length > MAX_CV_BYTES || bytes[0] !== 37 || bytes[1] !== 80 || bytes[2] !== 68 || bytes[3] !== 70) return null;
  var archivo = (nombre + " - " + puesto).replace(/[\\\/:*?"<>|]+/g, " ") + ".pdf";
  return Utilities.newBlob(bytes, "application/pdf", archivo);
}

function doPost(e) {
  try {
    var datos = JSON.parse(e.postData.contents);

    // Campo trampa, invisible para personas: si viene completo, es un bot.
    if (datos.website) return responder_({ ok: true });

    var puesto = linea_(datos.puesto, 120);
    var nombre = linea_(datos.nombre, 120);
    var email = linea_(datos.email, 254);
    var linkedin = linea_(datos.linkedin, 300);
    var mensaje = String(datos.mensaje || "").trim().slice(0, 2000);
    var cvBase64 = typeof datos.cv === "string" ? datos.cv : "";

    if (!puesto || !nombre) return rechazar_("missing_fields");
    if (!EMAIL_REGEX.test(email)) return rechazar_("invalid_email");
    if (linkedin && !LINKEDIN_REGEX.test(linkedin)) return rechazar_("invalid_linkedin");
    if (!linkedin && !cvBase64) return rechazar_("profile_required");
    if (datos.consentimiento !== true) return rechazar_("consent_required");

    var cv = null;
    if (cvBase64) {
      cv = leerCv_(cvBase64, nombre, puesto);
      if (!cv) return rechazar_("invalid_cv");
    }

    if (superaTope_()) return rechazar_("rate_limited");

    var props = PropertiesService.getScriptProperties();
    var linkCv = cv ? DriveApp.getFolderById(props.getProperty("CARPETA_ID")).createFile(cv).getUrl() : "";
    var planilla = SpreadsheetApp.openById(props.getProperty("PLANILLA_ID"));

    var hoja = planilla.getSheetByName("Postulaciones") || planilla.getSheets()[0];
    hoja.appendRow([
      new Date(),
      ESTADOS[0],
      celda_(puesto),
      celda_(nombre),
      celda_(email),
      linkedin,
      linkCv,
      celda_(mensaje),
      "",
      celda_(linea_(datos.consentimientoVersion, 40)),
    ]);

    avisar_(puesto, nombre, email, linkedin, mensaje, cv, planilla.getUrl());
    return responder_({ ok: true });
  } catch (err) {
    console.error("Error recibiendo postulación: " + err);
    return rechazar_("server_error");
  }
}

/** Si el mail falla (por ejemplo, cupo diario), la postulación ya quedó guardada. */
function avisar_(puesto, nombre, email, linkedin, mensaje, cv, urlPlanilla) {
  try {
    MailApp.sendEmail({
      to: AVISAR_A,
      replyTo: email,
      name: "Careers UX Capital",
      subject: "Nueva postulación: " + nombre + " · " + puesto,
      body: [
        "Puesto: " + puesto,
        "Nombre: " + nombre,
        "Email: " + email,
        "LinkedIn: " + (linkedin || "no lo dejó"),
        "CV: " + (cv ? "adjunto" : "no lo dejó"),
        "",
        mensaje || "(sin mensaje)",
        "",
        "Todas las postulaciones: " + urlPlanilla,
      ].join("\n"),
      attachments: cv ? [cv] : [],
    });
  } catch (err) {
    console.error("La postulación se guardó, pero falló el aviso por mail: " + err);
  }
}
