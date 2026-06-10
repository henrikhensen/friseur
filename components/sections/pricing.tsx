import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { priceList } from "@/lib/content";

export function Pricing() {
  return (
    <section id="preise" className="bg-secondary/40 py-24 md:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Preise"
          title="Transparent & fair"
          description="Alle Preise verstehen sich als Richtwerte. Den finalen Preis besprechen wir gemeinsam in Ihrer persönlichen Beratung."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {priceList.map((cat) => (
            <div
              key={cat.category}
              className="flex flex-col rounded-xl border border-border bg-card p-7 shadow-sm transition-shadow hover:shadow-lg"
            >
              <h3 className="text-center text-lg font-semibold">
                {cat.category}
              </h3>
              <div className="gold-divider mt-4" />
              <ul className="mt-6 flex-1 space-y-4">
                {cat.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-baseline justify-between gap-2 text-sm"
                  >
                    <span className="text-muted-foreground">{item.name}</span>
                    <span className="whitespace-nowrap font-medium text-foreground">
                      {item.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button asChild variant="gold" size="lg">
            <Link href="#termin">Jetzt Termin anfragen</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
