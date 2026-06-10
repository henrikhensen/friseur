import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";
import { gallery } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Gallery() {
  return (
    <section id="galerie" className="py-24 md:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Galerie"
          title="Ergebnisse, die für sich sprechen"
          description="Ein kleiner Einblick in unsere Arbeit – echte Looks, echte Transformationen."
        />

        <div className="mt-16 grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-3 lg:auto-rows-[260px]">
          {gallery.map((item, i) => (
            <figure
              key={item.label}
              className={cn(
                "group relative overflow-hidden rounded-xl",
                // Erste und vierte Kachel größer für ein dynamisches Raster
                (i === 0 || i === 3) && "row-span-2"
              )}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Hover-Overlay mit Label */}
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <figcaption className="p-5 text-sm font-medium uppercase tracking-wider text-white">
                  {item.label}
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
