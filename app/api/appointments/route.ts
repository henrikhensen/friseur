import { NextResponse } from "next/server";
import { appointmentSchema } from "@/lib/validation";
import { createAdminClient } from "@/lib/supabase/server";
import { generateAiReply } from "@/lib/ai";
import {
  sendCustomerConfirmation,
  sendSalonNotification,
} from "@/lib/email";
import type { AppointmentInput } from "@/types/appointment";

// KI-Aufruf kann länger dauern – großzügige Laufzeit (Vercel).
export const maxDuration = 60;

/**
 * POST /api/appointments
 *
 * Ablauf:
 *   1. Eingaben validieren
 *   2. KI-Antwort generieren (Claude)
 *   3. Anfrage + KI-Antwort in Supabase speichern
 *   4. Salon benachrichtigen + Kunden-Bestätigung versenden
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Ungültige Anfrage." },
      { status: 400 }
    );
  }

  // 1. Validierung
  const parsed = appointmentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Bitte überprüfen Sie Ihre Eingaben.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 422 }
    );
  }

  const data: AppointmentInput = {
    first_name: parsed.data.first_name.trim(),
    last_name: parsed.data.last_name.trim(),
    phone: parsed.data.phone.trim(),
    email: parsed.data.email.trim().toLowerCase(),
    service: parsed.data.service,
    preferred_date: parsed.data.preferred_date || undefined,
    message: parsed.data.message || undefined,
  };

  try {
    // 2. KI-Antwort erzeugen (mit Fallback bei Fehler/fehlendem Key)
    const aiReply = await generateAiReply(data);

    // 3. In Supabase speichern (Service-Role umgeht RLS)
    const supabase = createAdminClient();
    const { data: inserted, error: dbError } = await supabase
      .from("appointments")
      .insert({
        first_name: data.first_name,
        last_name: data.last_name,
        phone: data.phone,
        email: data.email,
        service: data.service,
        preferred_date: data.preferred_date ?? null,
        message: data.message ?? null,
        ai_reply: aiReply,
        status: "neu",
      })
      .select("id")
      .single();

    if (dbError) {
      console.error("Supabase-Insert fehlgeschlagen:", dbError);
      return NextResponse.json(
        { error: "Die Anfrage konnte nicht gespeichert werden." },
        { status: 500 }
      );
    }

    // 4. E-Mails versenden (parallel; Fehler werden intern geloggt)
    // Optional: E-Mail-Versand temporär deaktivieren durch Setzen von
    // DISABLE_EMAILS=true in der Umgebung (z. B. .env.local).
    if (process.env.DISABLE_EMAILS === "true") {
      console.log("[api] DISABLE_EMAILS=true — skipping email send");
    } else {
      console.log("[api] Sending emails for appointment id:", inserted?.id ?? null);
      const emailResults = await Promise.allSettled([
        sendSalonNotification(data),
        sendCustomerConfirmation(data, aiReply),
      ]);
      console.log("[api] Email send results:", emailResults);
    }

    return NextResponse.json({ ok: true, id: inserted?.id }, { status: 201 });
  } catch (error) {
    console.error("Unerwarteter Fehler in /api/appointments:", error);
    return NextResponse.json(
      { error: "Ein unerwarteter Fehler ist aufgetreten." },
      { status: 500 }
    );
  }
}
