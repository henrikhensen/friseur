import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { salon } from "@/lib/salon-config";

export const metadata: Metadata = {
  title: "Impressum",
  robots: { index: false, follow: true },
};

// Platzhalter – bitte mit den echten Angaben des Salons ausfüllen.
export default function ImpressumPage() {
  return (
    <div className="container max-w-2xl py-24">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-gold"
      >
        <ArrowLeft className="h-4 w-4" /> Zurück zur Startseite
      </Link>
      <h1 className="text-3xl font-semibold">Impressum</h1>
      <div className="mt-6 space-y-4 text-muted-foreground">
        <p>Angaben gemäß § 5 TMG:</p>
        <p>
          {salon.name}
          <br />
          {salon.addressParts.street}
          <br />
          {salon.addressParts.postalCode} {salon.addressParts.city}
        </p>
        <p>
          Telefon: {salon.phone}
          <br />
          E-Mail: {salon.email}
        </p>
        <p className="text-sm italic">
          Hinweis: Bitte ergänzen Sie hier die rechtlich erforderlichen Angaben
          (Inhaber:in, USt-IdNr., Aufsichtsbehörde, Verantwortliche:r i. S. d.
          § 18 MStV usw.).
        </p>
      </div>
    </div>
  );
}
