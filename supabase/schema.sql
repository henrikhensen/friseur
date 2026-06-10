-- ═══════════════════════════════════════════════════════════════
--  Supabase Schema – Tabelle `appointments` (Terminanfragen)
--  Im Supabase Dashboard → SQL Editor einfügen und ausführen.
-- ═══════════════════════════════════════════════════════════════

-- UUID-Generierung sicherstellen
create extension if not exists "pgcrypto";

-- ── Tabelle ─────────────────────────────────────────────────────
create table if not exists public.appointments (
  id             uuid primary key default gen_random_uuid(),
  first_name     text not null,
  last_name      text not null,
  phone          text not null,
  email          text not null,
  service        text not null,
  preferred_date text,
  message        text,
  -- Bearbeitungsstatus
  status         text not null default 'neu'
                 check (status in ('neu', 'kontaktiert', 'termin_bestaetigt', 'abgeschlossen')),
  -- Automatisch generierte KI-Antwort (zur Nachvollziehbarkeit gespeichert)
  ai_reply       text,
  created_at     timestamptz not null default now()
);

-- Index für schnelle Sortierung im Dashboard
create index if not exists appointments_created_at_idx
  on public.appointments (created_at desc);

create index if not exists appointments_status_idx
  on public.appointments (status);

-- ── Row Level Security ──────────────────────────────────────────
alter table public.appointments enable row level security;

-- Inserts erfolgen serverseitig mit dem Service-Role-Key (umgeht RLS).
-- Es gibt daher BEWUSST keine öffentliche Insert-Policy.

-- Angemeldete Nutzer (Admins) dürfen alle Anfragen lesen:
drop policy if exists "Admins können Anfragen lesen" on public.appointments;
create policy "Admins können Anfragen lesen"
  on public.appointments
  for select
  to authenticated
  using (true);

-- Angemeldete Nutzer dürfen den Status aktualisieren:
drop policy if exists "Admins können Anfragen aktualisieren" on public.appointments;
create policy "Admins können Anfragen aktualisieren"
  on public.appointments
  for update
  to authenticated
  using (true)
  with check (true);

-- Optional: Angemeldete Nutzer dürfen Anfragen löschen:
drop policy if exists "Admins können Anfragen löschen" on public.appointments;
create policy "Admins können Anfragen löschen"
  on public.appointments
  for delete
  to authenticated
  using (true);

-- ── Admin-Benutzer anlegen ──────────────────────────────────────
-- Lege deine Admin-Logins unter:
--   Dashboard → Authentication → Users → "Add user"
-- an (E-Mail + Passwort). Diese können sich dann unter /admin/login anmelden.
-- (Tipp: E-Mail-Bestätigung für diesen Nutzer ggf. deaktivieren.)
