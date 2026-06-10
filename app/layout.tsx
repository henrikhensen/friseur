import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { StructuredData } from "@/components/structured-data";
import { salon, siteUrl } from "@/lib/salon-config";

// Elegante Serif für Überschriften, klare Sans für Fließtext
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const title = `${salon.name} – Friseur in ${salon.addressParts.city} | Schnitt, Coloration & Styling`;
const description =
  "Premium-Friseursalon für Damen & Herren: professionelle Schnitte, Colorationen, Balayage und Styling auf höchstem Niveau. Jetzt unkompliziert Termin anfragen.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${salon.name}`,
  },
  description,
  keywords: [
    "Friseur",
    "Friseursalon",
    salon.addressParts.city,
    "Damenhaarschnitt",
    "Herrenhaarschnitt",
    "Balayage",
    "Coloration",
    "Haarstyling",
    "Bartpflege",
    "Termin Friseur",
  ],
  authors: [{ name: salon.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: siteUrl,
    siteName: salon.name,
    title,
    description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${salon.name} – Premium Friseursalon`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#1a1714",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className={`${serif.variable} ${sans.variable}`}>
      <body>
        {children}
        <Toaster position="top-center" richColors />
        <StructuredData />
      </body>
    </html>
  );
}
