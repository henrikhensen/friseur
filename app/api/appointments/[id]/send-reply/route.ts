import { NextResponse } from "next/server";
import { createClient, createAdminClient } from "@/lib/supabase/server";
import { Resend } from "resend";
import { salon } from "@/lib/salon-config";
 
/**
 * POST /api/appointments/[id]/send-reply
 * Schickt die gespeicherte KI-Antwort per E-Mail an den Kunden.
 * Nur für angemeldete Admins. Setzt Status automatisch auf "kontaktiert".
 */
export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
 
  // Auth-Check
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
 
  if (!user) {
    return NextResponse.json({ error: "Nicht autorisiert." }, { status: 401 });
  }
 
  // Anfrage + KI-Antwort aus Supabase laden
  const adminClient = createAdminClient();
  const { data: appointment, error: fetchError } = await adminClient
    .from("appointments")
    .select("*")
    .eq("id", id)
    .single();
 
  if (fetchError || !appointment) {
    return NextResponse.json(
      { error: "Anfrage nicht gefunden." },
      { status: 404 }
    );
  }
 
  if (!appointment.ai_reply) {
    return NextResponse.json(
      { error: "Keine KI-Antwort vorhanden." },
      { status: 400 }
    );
  }
 
  // E-Mail senden via Resend
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json(
      { error: "E-Mail-Versand nicht konfiguriert." },
      { status: 500 }
    );
  }
 
  const resend = new Resend(process.env.RESEND_API_KEY);
 
  const { error: emailError } = await resend.emails.send({
    from: process.env.EMAIL_FROM!,
    to: appointment.email,
    subject: `Ihre Terminanfrage bei ${salon.name}`,
    text: `${appointment.ai_reply}\n\nMit freundlichen Grüßen\n${salon.name}\n${salon.phone}\n${salon.email}`,
    html: `
      <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; color: #333;">
        <h2 style="color: #b8960c; font-size: 18px;">${salon.name}</h2>
        <p style="line-height: 1.7; white-space: pre-line;">${appointment.ai_reply}</p>
        <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 24px 0;" />
        <p style="font-size: 13px; color: #888;">
          ${salon.name} &bull; ${salon.phone} &bull; ${salon.email}
        </p>
      </div>
    `,
  });
 
  if (emailError) {
    console.error("E-Mail-Versand fehlgeschlagen:", emailError);
    return NextResponse.json(
      { error: "E-Mail konnte nicht gesendet werden." },
      { status: 500 }
    );
  }
 
  // Status auf "kontaktiert" setzen
  await adminClient
    .from("appointments")
    .update({ status: "kontaktiert" })
    .eq("id", id);
 
  return NextResponse.json({ ok: true });
}
