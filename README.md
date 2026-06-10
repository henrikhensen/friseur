# Salon Lumière — Premium Friseur-Landingpage

Eine moderne, hochwertige und conversion-optimierte Landingpage für Friseursalons.
Inklusive Terminanfrage-System, KI-generierten Antworten, E-Mail-Versand und
geschütztem Admin-Dashboard.

Gebaut mit **Next.js 15 · TypeScript · Tailwind CSS · shadcn/ui · Supabase ·
Resend · Claude API** — bereit für **Vercel**.

---

## ✨ Funktionen

- **Premium-Design**: warme Creme-Palette, Gold-Akzente, elegante Serif-Typografie, dezente Animationen, mobile-first.
- **Komplette Landingpage**: Hero, Leistungen, Preise, Über uns, Bewertungen, Galerie, FAQ, Kontakt.
- **Terminanfrage-System**: validiertes Formular → Speicherung in Supabase.
- **KI-Antwortsystem**: Claude (`claude-opus-4-8`) erzeugt automatisch eine professionelle Bestätigung.
- **E-Mail-Versand (Resend)**: Benachrichtigung an den Salon + Bestätigung an den Kunden.
- **Admin-Dashboard**: geschützt (Supabase Auth), Anfragen ansehen, filtern, Status ändern.
- **SEO**: Meta-Tags, Open Graph, `sitemap.xml`, `robots.txt`, strukturierte Daten (LocalBusiness/HairSalon + FAQ) für lokale SEO.

---

## 📁 Projektstruktur

```
.
├── app/
│   ├── layout.tsx                 # Root-Layout, Fonts, globale Metadaten/SEO
│   ├── page.tsx                   # Landingpage (setzt alle Sektionen zusammen)
│   ├── globals.css                # Tailwind + Design-Tokens (Farben, Fonts)
│   ├── sitemap.ts                 # Dynamische sitemap.xml
│   ├── robots.ts                  # robots.txt
│   ├── impressum/page.tsx         # Rechtliche Platzhalterseite
│   ├── datenschutz/page.tsx       # Rechtliche Platzhalterseite
│   ├── admin/
│   │   ├── login/page.tsx         # Admin-Login (Supabase Auth)
│   │   ├── page.tsx               # Dashboard (Server Component, Auth-Check)
│   │   └── dashboard-client.tsx   # Dashboard-UI (Filter, Status, Logout)
│   └── api/
│       ├── appointments/route.ts          # POST: Anfrage speichern + KI + Mail
│       └── appointments/[id]/route.ts     # PATCH: Status ändern (Admin)
├── components/
│   ├── section-heading.tsx        # Wiederverwendbare Sektions-Überschrift
│   ├── structured-data.tsx        # JSON-LD (SEO)
│   ├── sections/                  # Alle Landingpage-Sektionen
│   │   ├── navbar.tsx  hero.tsx  services.tsx  pricing.tsx  about.tsx
│   │   ├── testimonials.tsx  gallery.tsx  faq.tsx  contact.tsx
│   │   ├── appointment-form.tsx   # Terminformular (Client Component)
│   │   └── footer.tsx
│   └── ui/                        # shadcn/ui-Komponenten
│       ├── button.tsx  card.tsx  input.tsx  textarea.tsx  label.tsx
│       ├── accordion.tsx  select.tsx  badge.tsx  sonner.tsx
├── lib/
│   ├── utils.ts                   # cn()-Helper
│   ├── salon-config.ts            # Salon-Stammdaten (Name, Kontakt, Zeiten)
│   ├── content.ts                 # Inhalte: Leistungen, Preise, Bewertungen, FAQ
│   ├── validation.ts              # Zod-Schema des Formulars
│   ├── ai.ts                      # KI-Antwortsystem (Claude API)
│   ├── email.ts                   # E-Mail-Versand (Resend)
│   └── supabase/
│       ├── client.ts              # Browser-Client
│       └── server.ts              # Server-Client + Admin-Client (Service Role)
├── types/
│   └── appointment.ts             # Typen & Status-Labels
├── supabase/
│   └── schema.sql                 # Datenbank-Schema + RLS-Policies
├── middleware.ts                  # Session-Refresh + Schutz von /admin
├── .env.example                   # Vorlage für Umgebungsvariablen
├── next.config.mjs  tailwind.config.ts  tsconfig.json  components.json
└── package.json
```

---

## 🚀 Installation (Schritt für Schritt)

### 1. Abhängigkeiten installieren

```bash
npm install
```

### 2. Umgebungsvariablen anlegen

```bash
cp .env.example .env.local
```

Anschließend `.env.local` mit deinen Werten füllen (siehe Tabelle unten).

### 3. Supabase einrichten

1. Projekt auf [supabase.com](https://supabase.com) erstellen.
2. **SQL Editor** öffnen, Inhalt von `supabase/schema.sql` einfügen und ausführen.
3. Unter **Project Settings → API** die URL und Keys kopieren:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` → `SUPABASE_SERVICE_ROLE_KEY` (geheim!)
4. **Authentication → Users → Add user**: Admin-Login (E-Mail + Passwort) anlegen.
   (E-Mail-Bestätigung für diesen Nutzer ggf. deaktivieren.)

### 4. Resend einrichten (E-Mail)

1. Account auf [resend.com](https://resend.com) erstellen, Domain verifizieren.
2. API-Key erstellen → `RESEND_API_KEY`.
3. `EMAIL_FROM` auf eine Adresse deiner verifizierten Domain setzen.
   *(Zum Testen funktioniert `onboarding@resend.dev` als Absender.)*
4. `SALON_NOTIFICATION_EMAIL` = Adresse, die die Anfragen empfangen soll.

### 5. Claude API einrichten (KI-Antworten)

1. API-Key unter [console.anthropic.com](https://console.anthropic.com/settings/keys) erstellen.
2. Als `ANTHROPIC_API_KEY` hinterlegen.

> 💡 **Robust by Design:** Fehlt der Key oder schlägt ein Aufruf fehl, wird automatisch
> eine solide Standard-Antwort verwendet — der Kunde erhält **immer** eine Bestätigung.

### 6. Entwicklungsserver starten

```bash
npm run dev
```

→ Landingpage: <http://localhost:3000>
→ Admin: <http://localhost:3000/admin>

### 7. Produktions-Build (optional lokal testen)

```bash
npm run build && npm start
```

---

## 🔐 Umgebungsvariablen

| Variable | Erforderlich | Beschreibung |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | empfohlen | Öffentliche Basis-URL (für SEO, OG, Canonical). |
| `NEXT_PUBLIC_SUPABASE_URL` | ✅ | Supabase Project URL. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | ✅ | Supabase Anon/Public Key. |
| `SUPABASE_SERVICE_ROLE_KEY` | ✅ | Service-Role-Key (nur serverseitig, umgeht RLS). |
| `RESEND_API_KEY` | ✅* | Resend API-Key für den E-Mail-Versand. |
| `EMAIL_FROM` | ✅* | Verifizierte Absenderadresse. |
| `SALON_NOTIFICATION_EMAIL` | ✅* | Empfängeradresse des Salons. |
| `ANTHROPIC_API_KEY` | optional | Claude API-Key für KI-Antworten (Fallback ohne Key). |
| `NEXT_PUBLIC_SALON_NAME` | optional | Überschreibt den Salon-Namen. |
| `NEXT_PUBLIC_SALON_PHONE` | optional | Telefonnummer. |
| `NEXT_PUBLIC_SALON_EMAIL` | optional | Kontakt-E-Mail. |
| `NEXT_PUBLIC_SALON_ADDRESS` | optional | Adresse. |

\* *Ohne diese Variablen funktioniert das Speichern weiterhin; nur der jeweilige
E-Mail-Versand wird übersprungen (mit Log-Hinweis).*

---

## 🗄️ Datenbank-Schema

Vollständiges SQL in [`supabase/schema.sql`](supabase/schema.sql).

Tabelle `appointments`:

| Feld | Typ | Hinweis |
|---|---|---|
| `id` | uuid | Primärschlüssel |
| `first_name` | text | Vorname |
| `last_name` | text | Nachname |
| `phone` | text | Telefon |
| `email` | text | E-Mail |
| `service` | text | Gewünschte Leistung |
| `preferred_date` | text | Wunschdatum (optional) |
| `message` | text | Nachricht (optional) |
| `status` | text | `neu` · `kontaktiert` · `termin_bestaetigt` · `abgeschlossen` |
| `ai_reply` | text | Gespeicherte KI-Antwort |
| `created_at` | timestamptz | Eingangszeitpunkt |

Row Level Security ist aktiv: Inserts laufen serverseitig über den Service-Role-Key;
angemeldete Admins dürfen lesen, aktualisieren und löschen.

---

## ▲ Deployment auf Vercel

1. Repository zu GitHub pushen.
2. Auf [vercel.com](https://vercel.com) importieren.
3. Alle Umgebungsvariablen aus `.env.local` in den **Project Settings → Environment Variables** hinterlegen.
4. `NEXT_PUBLIC_SITE_URL` auf die finale Produktions-URL setzen.
5. Deploy. Fertig.

---

## 🎨 Anpassung

- **Stammdaten** (Name, Kontakt, Öffnungszeiten, Geo): `lib/salon-config.ts`
- **Inhalte** (Leistungen, Preise, Bewertungen, FAQ, Galerie): `lib/content.ts`
- **Farben & Schriften**: `app/globals.css` (CSS-Variablen) + `tailwind.config.ts`
- **Bilder**: aktuell Unsplash-Demobilder (in `next.config.mjs` erlaubt) — für die
  Produktion durch eigene, optimierte Bilder ersetzen und ggf. lokal unter `public/` ablegen.
- **OG-Bild**: lege `public/og-image.jpg` (1200×630) ab — wird in den Open-Graph-Tags referenziert.

---

## ✅ Performance & Best Practices

- `next/image` mit `priority` für das Hero-Bild, responsive `sizes`.
- `next/font` (Self-Hosting der Google Fonts, kein Layout-Shift).
- Server Components als Standard, Client-Komponenten nur wo nötig.
- Lazy-geladene Google-Maps-Einbettung.
- Semantisches HTML, ARIA-Labels, Fokus-States → gute Accessibility.

Diese Struktur ist auf hohe Lighthouse-Scores (Performance / A11y / Best Practices / SEO)
ausgelegt. Eigene, korrekt dimensionierte Bilder verbessern die Werte zusätzlich.
"# friseur" 
