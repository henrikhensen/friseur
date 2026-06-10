import { Star, Quote } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { testimonials } from "@/lib/content";
import { cn } from "@/lib/utils";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} von 5 Sternen`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            "h-4 w-4",
            i < rating ? "fill-gold text-gold" : "text-muted-foreground/30"
          )}
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="bewertungen" className="bg-primary py-24 text-primary-foreground md:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Bewertungen"
          title="Das sagen unsere Kund:innen"
          description="Vertrauen entsteht durch Erfahrung – lesen Sie selbst, warum unsere Gäste immer wieder kommen."
          className="[&_h2]:text-primary-foreground [&_p]:text-primary-foreground/70"
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm"
            >
              <Quote className="h-7 w-7 text-gold" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-primary-foreground/85">
                „{t.text}"
              </blockquote>
              <figcaption className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-xs text-primary-foreground/60">
                    {t.service}
                  </div>
                </div>
                <Stars rating={t.rating} />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
