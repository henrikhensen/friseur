import { Resend } from "resend";
import { salon } from "./salon-config";
import type { AppointmentInput } from "@/types/appointment";

/**
 * E-Mail-Versand über Resend.
 * Zwei Mails pro Anfrage:
 *   1. Benachrichtigung an den Salon (alle Kundendaten)
 *   2. Bestätigung an den Kunden (inkl. KI-Antwort + Salon-Kontaktdaten)
 *
 * Fehler werden geloggt aber nicht geworfen – der Speichervorgang in der DB
 * soll nicht scheitern, nur weil eine E-Mail nicht versendet werden konnte.
 */

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

// Diagnostic logs to help trace where email sending may hang
console.log("[email] RESEND_API_KEY set:", !!process.env.RESEND_API_KEY);
console.log("[email] EMAIL_FROM:", process.env.EMAIL_FROM ?? "(not set)");
console.log(
  "[email] SALON_NOTIFICATION_EMAIL:",
  process.env.SALON_NOTIFICATION_EMAIL ?? salon.email
);

const FROM = process.env.EMAIL_FROM ?? `${salon.name} <onboarding@resend.dev>`;
const SALON_INBOX = process.env.SALON_NOTIFICATION_EMAIL ?? salon.email;

const escape = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function sendSalonNotification(data: AppointmentInput) {
  console.log("[email] sendSalonNotification called with:", {
    first_name: data.first_name,
    last_name: data.last_name,
    email: data.email,
    phone: data.phone,
    service: data.service,
  });

  if (!resend) {
    console.warn("[email] RESEND_API_KEY fehlt – Salon-Benachrichtigung übersprungen.");
    return;
  }

  const rows: [string, string][] = [
    ["Name", `${data.first_name} ${data.last_name}`],
    ["Telefon", data.phone],
    ["E-Mail", data.email],
    ["Leistung", data.service],
    ["Wunschdatum", data.preferred_date || "—"],
    ["Nachricht", data.message || "—"],
  ];

  const tableRows = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 14px;font-weight:600;color:#555;border-bottom:1px solid #eee;">${k}</td><td style="padding:8px 14px;border-bottom:1px solid #eee;">${escape(
          v
        )}</td></tr>`
    )
    .join("");

  try {
    const payload = {
      from: FROM,
      to: SALON_INBOX,
      replyTo: data.email,
      subject: `Neue Terminanfrage: ${data.service} – ${data.first_name} ${data.last_name}`,
      html: wrapEmail(
        "Neue Terminanfrage",
        `<p style="margin:0 0 16px;color:#333;">Es ist eine neue Anfrage über die Website eingegangen:</p>
         <table style="width:100%;border-collapse:collapse;font-size:14px;">${tableRows}</table>`
      ),
    };

    console.log("[email] Sending salon notification with payload:", {
      from: payload.from,
      to: payload.to,
      subject: payload.subject,
      replyTo: payload.replyTo,
    });

    const res = await resend.emails.send(payload as any);
    console.log("[email] Resend response (salon):", res);
  } catch (error) {
    console.error("[email] Salon-Benachrichtigung fehlgeschlagen:", error);
  }
}

export async function sendCustomerConfirmation(
  data: AppointmentInput,
  aiReply: string
) {
  console.log("[email] sendCustomerConfirmation called for:", data.email);

  if (!resend) {
    console.warn("[email] RESEND_API_KEY fehlt – Kundenbestätigung übersprungen.");
    return;
  }

  try {
    const payload = {
      from: FROM,
      to: data.email,
      subject: `Ihre Anfrage bei ${salon.name} ist eingegangen`,
      html: wrapEmail(
        "Vielen Dank für Ihre Anfrage",
        `<p style="margin:0 0 18px;color:#333;line-height:1.6;">${escape(
          aiReply
        ).replace(/\n/g, "<br/>")}</p>
         <div style="margin:24px 0;padding:18px 20px;background:#faf7f1;border-radius:10px;font-size:14px;color:#444;">
           <strong style="display:block;margin-bottom:8px;color:#1a1a1a;">${escape(
             salon.name
           )}</strong>
           ${escape(salon.address)}<br/>
           Tel.: ${escape(salon.phone)}<br/>
           E-Mail: ${escape(salon.email)}
         </div>
         <p style="margin:0;color:#888;font-size:13px;">Ihre Anfrage im Überblick: <strong>${escape(
           data.service
         )}</strong>${
           data.preferred_date
             ? ` · Wunschtermin: ${escape(data.preferred_date)}`
             : ""
         }</p>`
      ),
    };

    console.log("[email] Sending customer confirmation with payload:", {
      from: payload.from,
      to: payload.to,
      subject: payload.subject,
    });

    const res = await resend.emails.send(payload as any);
    console.log("[email] Resend response (customer):", res);
  } catch (error) {
    console.error("[email] Kundenbestätigung fehlgeschlagen:", error);
  }
}

/** Gemeinsames, schlichtes E-Mail-Layout. */
function wrapEmail(title: string, body: string) {
  return `<!DOCTYPE html>
  <html lang="de"><body style="margin:0;background:#f3f0ea;font-family:Helvetica,Arial,sans-serif;">
    <div style="max-width:600px;margin:0 auto;padding:32px 16px;">
      <div style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.06);">
        <div style="background:#1a1714;padding:28px 32px;">
          <span style="color:#c9a35e;font-size:11px;letter-spacing:3px;text-transform:uppercase;">${escape(
            salon.tagline
          )}</span>
          <h1 style="margin:6px 0 0;color:#fff;font-size:22px;font-family:Georgia,serif;">${escape(
            title
          )}</h1>
        </div>
        <div style="padding:32px;">${body}</div>
        <div style="padding:18px 32px;background:#faf7f1;color:#999;font-size:12px;text-align:center;">
          ${escape(salon.name)} · ${escape(salon.address)}
        </div>
      </div>
    </div>
  </body></html>`;
}
