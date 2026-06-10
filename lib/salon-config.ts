/**
 * Zentrale Salon-Stammdaten.
 * Werte können via NEXT_PUBLIC_* Umgebungsvariablen überschrieben werden,
 * sonst greifen die Defaults. Ein Ort für Name, Kontakt & Öffnungszeiten.
 */
export const salon = {
  name: process.env.NEXT_PUBLIC_SALON_NAME ?? "Salon Lumière",
  tagline: "Friseur & Hair Couture",
  phone: process.env.NEXT_PUBLIC_SALON_PHONE ?? "+49 30 123 456 78",
  email: process.env.NEXT_PUBLIC_SALON_EMAIL ?? "info@salon-lumiere.de",
  address: process.env.NEXT_PUBLIC_SALON_ADDRESS ?? "Friedrichstraße 100, 10117 Berlin",
  addressParts: {
    street: "Friedrichstraße 100",
    postalCode: "10117",
    city: "Berlin",
    country: "DE",
  },
  // Geokoordinaten für lokale SEO & Maps
  geo: { lat: 52.5170365, lng: 13.3888599 },
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
  },
  // Öffnungszeiten (für Anzeige + strukturierte Daten)
  hours: [
    { day: "Montag", time: "Geschlossen", closed: true },
    { day: "Dienstag", time: "09:00 – 19:00" },
    { day: "Mittwoch", time: "09:00 – 19:00" },
    { day: "Donnerstag", time: "09:00 – 20:00" },
    { day: "Freitag", time: "09:00 – 20:00" },
    { day: "Samstag", time: "09:00 – 16:00" },
    { day: "Sonntag", time: "Geschlossen", closed: true },
  ],
} as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
