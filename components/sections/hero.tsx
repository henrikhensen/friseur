import Image from "next/image";
import Link from "next/link";
import { Phone, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Großes Hero-Bild mit dunklem Verlauf für Lesbarkeit */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=2000&q=80"
          alt="Stilvoller Friseursalon-Innenraum"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />
      </div>

      <div className="container py-32">
        <div className="max-w-2xl animate-fade-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-sm">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
              ))}
            </div>
            <span className="text-xs font-medium text-white/90">
              Über 500 zufriedene Kund:innen
            </span>
          </div>

          <h1 className="font-serif text-4xl font-semibold leading-[1.1] text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Dein neuer Look
            <br />
            beginnt hier.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl">
            Professionelle Schnitte, Colorationen und Styling auf höchstem
            Niveau – in einer Atmosphäre, in der Sie sich rundum wohlfühlen.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" variant="gold">
              <Link href="#termin">Termin anfragen</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 bg-white/5 text-white hover:bg-white hover:text-primary"
            >
              <Link href="#kontakt">
                <Phone className="mr-1 h-4 w-4" /> Jetzt kontaktieren
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
