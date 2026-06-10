import Image from "next/image";
import { Award, Heart, Scissors, Sparkles } from "lucide-react";

const values = [
  {
    icon: Scissors,
    title: "Über 15 Jahre Erfahrung",
    text: "Ein eingespieltes Team aus Meister:innen ihres Fachs.",
  },
  {
    icon: Heart,
    title: "Beratung mit Herz",
    text: "Wir hören zu und finden gemeinsam Ihren perfekten Look.",
  },
  {
    icon: Sparkles,
    title: "Premium-Produkte",
    text: "Hochwertige, schonende und überwiegend vegane Pflege.",
  },
  {
    icon: Award,
    title: "Qualitätsversprechen",
    text: "Sie verlassen uns erst, wenn Sie restlos zufrieden sind.",
  },
];

export function About() {
  return (
    <section id="ueber-uns" className="py-24 md:py-32">
      <div className="container grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Teamfoto */}
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1633681926035-ec1ac984418a?auto=format&fit=crop&w=1000&q=80"
              alt="Das Team des Salons"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          {/* Dekorativer Goldrahmen */}
          <div className="absolute -bottom-5 -right-5 -z-10 h-full w-full rounded-2xl border-2 border-gold/40" />
        </div>

        <div>
          <p className="eyebrow mb-3">Über uns</p>
          <h2 className="text-3xl font-semibold sm:text-4xl md:text-[2.75rem]">
            Mehr als ein Friseur – ein Ort zum Wohlfühlen
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Seit über 15 Jahren ist es unsere Mission, Menschen nicht nur einen
            großartigen Haarschnitt, sondern ein echtes Erlebnis zu schenken.
            Bei uns treffen handwerkliche Präzision, aktuelle Trends und ehrliche
            Beratung auf eine ruhige, elegante Atmosphäre.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Jeder Besuch beginnt mit einem Gespräch – denn Ihr perfekter Look
            entsteht nur, wenn wir Sie und Ihre Wünsche wirklich verstehen.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {values.map((v) => (
              <div key={v.title} className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <v.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold">{v.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{v.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
