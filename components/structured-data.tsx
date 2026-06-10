import { salon, siteUrl } from "@/lib/salon-config";
import { faqs, services } from "@/lib/content";

/**
 * Strukturierte Daten (JSON-LD) für lokale SEO.
 * - HairSalon (LocalBusiness) mit Adresse, Geo, Öffnungszeiten
 * - FAQPage für Rich-Results
 * - OfferCatalog der Leistungen
 */
export function StructuredData() {
  const dayMap: Record<string, string> = {
    Montag: "Monday",
    Dienstag: "Tuesday",
    Mittwoch: "Wednesday",
    Donnerstag: "Thursday",
    Freitag: "Friday",
    Samstag: "Saturday",
    Sonntag: "Sunday",
  };

  const openingHours = salon.hours
    .filter((h) => !("closed" in h && h.closed))
    .map((h) => {
      const [opens, closes] = h.time.split(" – ");
      return {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: dayMap[h.day],
        opens,
        closes,
      };
    });

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    "@id": `${siteUrl}/#salon`,
    name: salon.name,
    image: `${siteUrl}/og-image.jpg`,
    url: siteUrl,
    telephone: salon.phone,
    email: salon.email,
    priceRange: "€€",
    address: {
      "@type": "PostalAddress",
      streetAddress: salon.addressParts.street,
      postalCode: salon.addressParts.postalCode,
      addressLocality: salon.addressParts.city,
      addressCountry: salon.addressParts.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: salon.geo.lat,
      longitude: salon.geo.lng,
    },
    openingHoursSpecification: openingHours,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Friseur-Leistungen",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title },
      })),
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
