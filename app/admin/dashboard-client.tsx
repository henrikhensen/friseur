"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  CalendarDays,
  LogOut,
  Mail,
  Phone,
  Search,
  Send,
  Sparkles,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  STATUS_LABELS,
  type Appointment,
  type AppointmentStatus,
} from "@/types/appointment";
import { salon } from "@/lib/salon-config";

const STATUS_ORDER: AppointmentStatus[] = [
  "neu",
  "kontaktiert",
  "termin_bestaetigt",
  "abgeschlossen",
];

export function DashboardClient({
  initialAppointments,
  userEmail,
}: {
  initialAppointments: Appointment[];
  userEmail: string;
}) {
  const router = useRouter();
  const [appointments, setAppointments] = useState(initialAppointments);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"alle" | AppointmentStatus>(
    "alle"
  );
  const [, startTransition] = useTransition();

  const stats = useMemo(() => {
    const counts: Record<string, number> = { gesamt: appointments.length };
    for (const s of STATUS_ORDER) {
      counts[s] = appointments.filter((a) => a.status === s).length;
    }
    return counts;
  }, [appointments]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return appointments.filter((a) => {
      const matchesStatus =
        statusFilter === "alle" || a.status === statusFilter;
      const matchesQuery =
        !q ||
        `${a.first_name} ${a.last_name} ${a.email} ${a.phone} ${a.service}`
          .toLowerCase()
          .includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [appointments, query, statusFilter]);

  async function updateStatus(id: string, status: AppointmentStatus) {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
    const res = await fetch(`/api/appointments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) router.refresh();
  }

  async function sendReply(id: string): Promise<boolean> {
    const res = await fetch(`/api/appointments/${id}/send-reply`, {
      method: "POST",
    });
    if (res.ok) {
      // Status lokal auf "kontaktiert" setzen
      setAppointments((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status: "kontaktiert" } : a))
      );
    }
    return res.ok;
  }

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    startTransition(() => {
      router.push("/admin/login");
      router.refresh();
    });
  }

  return (
    <div className="min-h-screen bg-secondary/30">
      {/* Kopfzeile */}
      <header className="border-b border-border bg-background">
        <div className="container flex h-16 items-center justify-between">
          <div>
            <span className="font-serif text-lg font-semibold">
              {salon.name}
            </span>
            <span className="ml-2 text-sm text-muted-foreground">Admin</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-muted-foreground sm:inline">
              {userEmail}
            </span>
            <Button variant="outline" size="sm" onClick={signOut}>
              <LogOut className="h-4 w-4" /> Abmelden
            </Button>
          </div>
        </div>
      </header>

      <main className="container py-8">
        <h1 className="text-2xl font-semibold">Terminanfragen</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Übersicht aller eingegangenen Anfragen.
        </p>

        {/* Statistik-Kacheln */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-5">
          <StatCard label="Gesamt" value={stats.gesamt} highlight />
          {STATUS_ORDER.map((s) => (
            <StatCard key={s} label={STATUS_LABELS[s]} value={stats[s]} />
          ))}
        </div>

        {/* Filterleiste */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Suche nach Name, E-Mail, Telefon oder Leistung ..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select
            value={statusFilter}
            onValueChange={(v) =>
              setStatusFilter(v as "alle" | AppointmentStatus)
            }
          >
            <SelectTrigger className="sm:w-56">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="alle">Alle Status</SelectItem>
              {STATUS_ORDER.map((s) => (
                <SelectItem key={s} value={s}>
                  {STATUS_LABELS[s]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Liste */}
        <div className="mt-6 space-y-4">
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-background p-12 text-center text-muted-foreground">
              Keine Anfragen gefunden.
            </div>
          ) : (
            filtered.map((a) => (
              <AppointmentRow
                key={a.id}
                appointment={a}
                onStatusChange={updateStatus}
                onSendReply={sendReply}
              />
            ))
          )}
        </div>
      </main>
    </div>
  );
}

function StatCard({
  label,
  value,
  highlight,
}: {
  label: string;
  value: number;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-4 ${
        highlight
          ? "border-gold/40 bg-gold/10"
          : "border-border bg-background"
      }`}
    >
      <div className="text-2xl font-semibold">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

function AppointmentRow({
  appointment: a,
  onStatusChange,
  onSendReply,
}: {
  appointment: Appointment;
  onStatusChange: (id: string, status: AppointmentStatus) => void;
  onSendReply: (id: string) => Promise<boolean>;
}) {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);

  const created = new Date(a.created_at).toLocaleString("de-DE", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  async function handleSend() {
    setSending(true);
    setError(false);
    const ok = await onSendReply(a.id);
    setSending(false);
    if (ok) {
      setSent(true);
    } else {
      setError(true);
    }
  }

  return (
    <div className="rounded-xl border border-border bg-background p-5 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-lg font-semibold">
              {a.first_name} {a.last_name}
            </h3>
            <Badge variant={a.status}>{STATUS_LABELS[a.status]}</Badge>
            <Badge variant="gold">{a.service}</Badge>
          </div>

          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <a
              href={`mailto:${a.email}`}
              className="flex items-center gap-1.5 hover:text-gold"
            >
              <Mail className="h-4 w-4" /> {a.email}
            </a>
            <a
              href={`tel:${a.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-1.5 hover:text-gold"
            >
              <Phone className="h-4 w-4" /> {a.phone}
            </a>
            {a.preferred_date && (
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4" /> Wunsch: {a.preferred_date}
              </span>
            )}
            <span className="text-muted-foreground/70">
              Eingegangen: {created}
            </span>
          </div>

          {a.message && (
            <p className="mt-3 rounded-lg bg-secondary/60 p-3 text-sm">
              „{a.message}"
            </p>
          )}

          {/* KI-Antwort mit Senden-Button */}
          {a.ai_reply && (
            <details className="mt-3 text-sm" open={a.status === "neu"}>
              <summary className="flex cursor-pointer items-center gap-1.5 font-medium text-gold">
                <Sparkles className="h-4 w-4" /> KI-Antwort anzeigen
              </summary>
              <div className="mt-2 rounded-lg border border-gold/30 bg-gold/5 p-3">
                <p className="text-muted-foreground">{a.ai_reply}</p>

                {/* Senden-Button */}
                <div className="mt-3 flex items-center gap-3">
                  {sent ? (
                    <span className="flex items-center gap-1.5 text-sm font-medium text-green-600">
                      ✓ Antwort wurde gesendet
                    </span>
                  ) : (
                    <Button
                      size="sm"
                      onClick={handleSend}
                      disabled={sending}
                      className="gap-1.5 bg-gold hover:bg-gold/90 text-white"
                    >
                      <Send className="h-3.5 w-3.5" />
                      {sending ? "Wird gesendet …" : "Antwort senden ✅"}
                    </Button>
                  )}
                  {error && (
                    <span className="text-sm text-destructive">
                      Fehler beim Senden. Bitte erneut versuchen.
                    </span>
                  )}
                </div>
              </div>
            </details>
          )}
        </div>

        {/* Status-Auswahl */}
        <div className="lg:w-52">
          <Select
            value={a.status}
            onValueChange={(v) => onStatusChange(a.id, v as AppointmentStatus)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUS_ORDER.map((s) => (
                <SelectItem key={s} value={s}>
                  {STATUS_LABELS[s]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
