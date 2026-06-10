/**
 * Inhalts-Daten der Landingpage: Leistungen, Preise, Bewertungen,
 * Galerie und FAQ. Zentral gepflegt, damit Sektionen schlank bleiben.
 */

export type Service = {
  slug: string;
  title: string;
  description: string;
  priceFrom: string;
  image: string;
  alt: string;
};

export const services: Service[] = [
  {
    slug: "damenhaarschnitt",
    title: "Damenhaarschnitt",
    description:
      "Individuelle Schnitte, abgestimmt auf Gesichtsform, Haarstruktur und Ihren Lifestyle – inklusive Beratung, Wäsche und Styling.",
    priceFrom: "ab 59 €",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80",
    alt: "Friseurin schneidet die Haare einer Kundin im Salon",
  },
  {
    slug: "herrenhaarschnitt",
    title: "Herrenhaarschnitt",
    description:
      "Klassisch oder modern: präzise Schnitte mit sauberen Konturen, Maschinen- und Scherenarbeit für den perfekten Look.",
    priceFrom: "ab 39 €",
    image:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=80",
    alt: "Herr beim Haarschnitt im Friseursalon",
  },
  {
    slug: "coloration",
    title: "Coloration",
    description:
      "Brillante, langanhaltende Farben mit hochwertigen, pflegenden Produkten – von der Auffrischung bis zur kompletten Veränderung.",
    priceFrom: "ab 75 €",
    image:
      "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=80",
    alt: "Haarfärbung mit Farbpinsel im Salon",
  },
  {
    slug: "balayage",
    title: "Balayage",
    description:
      "Natürliche, handgemalte Strähnen für sonnengeküsste Übergänge und maximale Tiefe – die Königsdisziplin der Coloration.",
    priceFrom: "ab 139 €",
    image:
      "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=900&q=80",
    alt: "Frau mit Balayage-Haaren",
  },
  {
    slug: "styling",
    title: "Styling & Hochsteckfrisuren",
    description:
      "Für Alltag, Business oder den großen Tag: Föhnstyling, Wellen und elegante Hochsteckfrisuren für jeden Anlass.",
    priceFrom: "ab 45 €",
    image:
      "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=80",
    alt: "Elegantes Haarstyling im Salon",
  },
  {
    slug: "bartpflege",
    title: "Bartpflege",
    description:
      "Konturieren, trimmen und pflegen – mit heißem Handtuch und Öl für den gepflegten, definierten Bart.",
    priceFrom: "ab 25 €",
    image:
      "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=80",
    alt: "Barbier bei der Bartpflege",
  },
];

export type PriceCategory = {
  category: string;
  items: { name: string; price: string }[];
};

export const priceList: PriceCategory[] = [
  {
    category: "Damen",
    items: [
      { name: "Waschen, Schneiden, Föhnen", price: "59 €" },
      { name: "Trockenhaarschnitt", price: "45 €" },
      { name: "Pony schneiden", price: "15 €" },
      { name: "Waschen & Föhnen", price: "35 €" },
    ],
  },
  {
    category: "Herren",
    items: [
      { name: "Waschen, Schneiden, Styling", price: "39 €" },
      { name: "Maschinenschnitt", price: "25 €" },
      { name: "Bart trimmen & formen", price: "25 €" },
      { name: "Komplettpaket Haar & Bart", price: "55 €" },
    ],
  },
  {
    category: "Farbe",
    items: [
      { name: "Ansatzfarbe", price: "ab 65 €" },
      { name: "Komplettfarbe", price: "ab 89 €" },
      { name: "Strähnen / Foliensträhnen", price: "ab 95 €" },
      { name: "Balayage", price: "ab 139 €" },
    ],
  },
  {
    category: "Styling",
    items: [
      { name: "Föhnstyling", price: "35 €" },
      { name: "Locken / Wellen", price: "45 €" },
      { name: "Hochsteckfrisur", price: "ab 79 €" },
      { name: "Pflegekur / Treatment", price: "ab 29 €" },
    ],
  },
];

export type Testimonial = {
  name: string;
  text: string;
  rating: number;
  service: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Laura M.",
    rating: 5,
    service: "Balayage",
    text: "Meine Balayage ist ein Traum – so natürlich und genau wie besprochen. Das Team nimmt sich wirklich Zeit für eine ehrliche Beratung. Komme nie wieder woanders hin!",
  },
  {
    name: "Sebastian K.",
    rating: 5,
    service: "Herrenhaarschnitt",
    text: "Endlich ein Friseur, der zuhört. Sauberer Schnitt, top Atmosphäre und ein faires Preis-Leistungs-Verhältnis. Absolute Empfehlung.",
  },
  {
    name: "Nadine R.",
    rating: 5,
    service: "Coloration",
    text: "Ich hatte eine Farbpanne von woanders – hier wurde alles gerettet und sieht besser aus als je zuvor. Echte Profis mit viel Herz.",
  },
  {
    name: "Julia T.",
    rating: 5,
    service: "Hochsteckfrisur",
    text: "Für meine Hochzeit gestylt – ich habe mich so wunderschön gefühlt. Die Frisur hielt den ganzen Tag und Abend. Tausend Dank!",
  },
  {
    name: "Markus B.",
    rating: 4,
    service: "Bartpflege",
    text: "Sehr angenehmer Service, heißes Handtuch inklusive. Mein Bart war noch nie so gepflegt. Kleiner Stern Abzug nur wegen Wartezeit – aber es lohnt sich.",
  },
  {
    name: "Sophie L.",
    rating: 5,
    service: "Damenhaarschnitt",
    text: "Stilvoller Salon, kompetente Beratung und ein Schnitt, der perfekt zu mir passt. Man merkt: Hier wird Handwerk mit Leidenschaft gelebt.",
  },
];

export type GalleryItem = {
  image: string;
  alt: string;
  label: string;
};

export const gallery: GalleryItem[] = [
  {
    image:
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80",
    alt: "Frische Coloration mit warmen Tönen",
    label: "Warme Coloration",
  },
  {
    image:
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=80",
    alt: "Moderner Bob-Schnitt",
    label: "Präziser Bob",
  },
  {
    image:
      "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80",
    alt: "Elegante Hochsteckfrisur",
    label: "Hochsteckfrisur",
  },
  {
    image:
      "https://images.unsplash.com/photo-1635273051936-c36c30c70591?auto=format&fit=crop&w=800&q=80",
    alt: "Sonnengeküsste Balayage",
    label: "Balayage",
  },
  {
    image:
      "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&w=800&q=80",
    alt: "Klassischer Herrenschnitt",
    label: "Herren Cut",
  },
  {
    image:
      "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=800&q=80",
    alt: "Glamouröse Wellen",
    label: "Glamour Waves",
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "Brauche ich einen Termin?",
    answer:
      "Wir empfehlen eine Terminvereinbarung, um Ihnen die volle Aufmerksamkeit und kurze Wartezeiten zu garantieren. Nutzen Sie einfach unser Anfrageformular oder rufen Sie uns an. Spontane Besuche sind je nach Auslastung ebenfalls möglich.",
  },
  {
    question: "Welche Zahlungsmethoden werden akzeptiert?",
    answer:
      "Sie können bei uns bar, mit EC-Karte sowie mit allen gängigen Kreditkarten (Visa, Mastercard) und kontaktlos via Apple Pay / Google Pay bezahlen.",
  },
  {
    question: "Wie lange dauert eine Behandlung?",
    answer:
      "Ein Herrenhaarschnitt dauert ca. 30–45 Minuten, ein Damenhaarschnitt 45–60 Minuten. Colorationen und Balayage planen wir mit 2–3 Stunden ein. Den genauen Zeitrahmen besprechen wir bei Ihrer Terminanfrage.",
  },
  {
    question: "Bekomme ich vorab eine Beratung?",
    answer:
      "Selbstverständlich. Jede Behandlung beginnt mit einer ausführlichen, kostenlosen Beratung. So stellen wir sicher, dass das Ergebnis genau Ihren Wünschen entspricht.",
  },
  {
    question: "Verwendet ihr nachhaltige Produkte?",
    answer:
      "Ja, wir setzen auf hochwertige, schonende und überwiegend vegane Pflege- und Farbprodukte, die Haar und Kopfhaut nicht unnötig belasten.",
  },
  {
    question: "Kann ich einen Termin kostenlos stornieren?",
    answer:
      "Termine können bis 24 Stunden vorher kostenlos verschoben oder storniert werden. Geben Sie uns einfach kurz telefonisch oder per E-Mail Bescheid.",
  },
];

/** Auswahl-Liste für das Terminformular (synchron zu den Leistungen). */
export const serviceOptions = [
  "Damenhaarschnitt",
  "Herrenhaarschnitt",
  "Coloration",
  "Balayage",
  "Styling / Hochsteckfrisur",
  "Bartpflege",
  "Beratung / Sonstiges",
];
