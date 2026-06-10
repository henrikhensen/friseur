import Link from "next/link";
import { Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";
import { salon } from "@/lib/salon-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-16">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Marke */}
          <div>
            <span className="font-serif text-2xl font-semibold">
              {salon.name}
            </span>
            <p className="mt-1 text-xs uppercase tracking-[0.3em] text-gold">
              {salon.tagline}
            </p>
            <p className="mt-4 max-w-xs text-sm text-primary-foreground/70">
              Ihr Premium-Friseursalon für Schnitte, Farbe und Styling auf
              höchstem Niveau.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={salon.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-gold hover:text-gold"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={salon.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-gold hover:text-gold"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/70">
              {[
                ["#leistungen", "Leistungen"],
                ["#preise", "Preise"],
                ["#ueber-uns", "Über uns"],
                ["#galerie", "Galerie"],
                ["#bewertungen", "Bewertungen"],
                ["#termin", "Termin anfragen"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="transition-colors hover:text-gold">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold">
              Kontakt
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/70">
              <li className="flex gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-gold" />
                {salon.address}
              </li>
              <li className="flex gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={`tel:${salon.phone.replace(/\s/g, "")}`}
                  className="hover:text-gold"
                >
                  {salon.phone}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <a href={`mailto:${salon.email}`} className="hover:text-gold">
                  {salon.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-primary-foreground/50 sm:flex-row">
          <p>
            © {year} {salon.name}. Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-5">
            <Link href="/impressum" className="hover:text-gold">
              Impressum
            </Link>
            <Link href="/datenschutz" className="hover:text-gold">
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
