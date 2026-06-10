import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { AppointmentForm } from "@/components/sections/appointment-form";
import { salon } from "@/lib/salon-config";

export function Contact() {
  // Google-Maps-Embed-URL (ohne API-Key – einfache Place-Suche).
  const mapsQuery = encodeURIComponent(salon.address);
  const mapsEmbed = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;

  return (
    <>
      {/* Terminanfrage-Bereich */}
      <section id="termin" className="py-24 md:py-32">
        <div className="container grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Termin anfragen"
              title="Bereit für Ihren neuen Look?"
              description="Füllen Sie das Formular aus – wir prüfen Ihren Wunschtermin und melden uns schnellstmöglich persönlich bei Ihnen."
              align="left"
            />
            <div className="mt-8 space-y-4">
              <ContactRow icon={Phone} label="Telefon">
                <a
                  href={`tel:${salon.phone.replace(/\s/g, "")}`}
                  className="hover:text-gold"
                >
                  {salon.phone}
                </a>
              </ContactRow>
              <ContactRow icon={Mail} label="E-Mail">
                <a href={`mailto:${salon.email}`} className="hover:text-gold">
                  {salon.email}
                </a>
              </ContactRow>
            </div>
          </div>

          <AppointmentForm />
        </div>
      </section>

      {/* Kontaktbereich: Adresse, Öffnungszeiten, Karte */}
      <section id="kontakt" className="bg-secondary/40 py-24 md:py-32">
        <div className="container">
          <SectionHeading
            eyebrow="Kontakt & Anfahrt"
            title="So finden Sie uns"
          />

          <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="space-y-8">
              <ContactRow icon={MapPin} label="Adresse">
                {salon.address}
              </ContactRow>
              <ContactRow icon={Phone} label="Telefon">
                <a
                  href={`tel:${salon.phone.replace(/\s/g, "")}`}
                  className="hover:text-gold"
                >
                  {salon.phone}
                </a>
              </ContactRow>
              <ContactRow icon={Mail} label="E-Mail">
                <a href={`mailto:${salon.email}`} className="hover:text-gold">
                  {salon.email}
                </a>
              </ContactRow>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <Clock className="h-5 w-5" />
                </div>
                <div className="w-full">
                  <p className="text-sm font-semibold">Öffnungszeiten</p>
                  <ul className="mt-2 space-y-1.5">
                    {salon.hours.map((h) => (
                      <li
                        key={h.day}
                        className="flex justify-between gap-4 text-sm text-muted-foreground"
                      >
                        <span>{h.day}</span>
                        <span
                          className={
                            "closed" in h && h.closed
                              ? "text-muted-foreground/60"
                              : "font-medium text-foreground"
                          }
                        >
                          {h.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Google-Maps-Einbettung */}
            <div className="min-h-[360px] overflow-hidden rounded-2xl border border-border shadow-sm">
              <iframe
                title="Standort auf Google Maps"
                src={mapsEmbed}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[360px] w-full border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactRow({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ElementType;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-sm font-semibold">{label}</p>
        <p className="mt-1 text-muted-foreground">{children}</p>
      </div>
    </div>
  );
}
