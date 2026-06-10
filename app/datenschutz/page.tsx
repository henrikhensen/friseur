import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { salon } from "@/lib/salon-config";

export const metadata: Metadata = {
  title: "Datenschutz",
  robots: { index: false, follow: true },
};

// Platzhalter – bitte durch eine rechtssichere Datenschutzerklärung ersetzen.
export default function DatenschutzPage() {
  return (
    <div className="container max-w-2xl py-24">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-gold"
      >
        <ArrowLeft className="h-4 w-4" /> Zurück zur Startseite
      </Link>
      <h1 className="text-3xl font-semibold">Datenschutzerklärung</h1>
      <div className="mt-6 space-y-5 text-muted-foreground">
        <section>
          <h2 className="text-lg font-semibold text-foreground">
            1. Verantwortlicher
          </h2>
          <p className="mt-2">
            {salon.name}, {salon.address}, {salon.email}
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">
            2. Terminanfragen
          </h2>
          <p className="mt-2">
            Wenn Sie unser Kontakt-/Terminformular nutzen, verarbeiten wir die
            von Ihnen angegebenen Daten (Name, Telefon, E-Mail, gewünschte
            Leistung, Wunschdatum, Nachricht) ausschließlich zur Bearbeitung
            Ihrer Anfrage (Art. 6 Abs. 1 lit. b DSGVO). Die Daten werden bei
            unserem Dienstleister gespeichert und für den E-Mail-Versand
            verarbeitet.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">
            3. Ihre Rechte
          </h2>
          <p className="mt-2">
            Sie haben das Recht auf Auskunft, Berichtigung, Löschung,
            Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch.
          </p>
        </section>
        <p className="text-sm italic">
          Hinweis: Dies ist ein Muster. Bitte lassen Sie eine vollständige,
          rechtssichere Datenschutzerklärung erstellen (inkl. Hinweisen zu
          Supabase, Resend, Hosting/Vercel, ggf. Google Maps & eingesetzten
          Diensten).
        </p>
      </div>
    </div>
  );
}
