/** Status-Werte einer Terminanfrage (synchron zur DB-Constraint). */
export type AppointmentStatus =
  | "neu"
  | "kontaktiert"
  | "termin_bestaetigt"
  | "abgeschlossen";

/** Menschlich lesbare Labels für die Status-Werte. */
export const STATUS_LABELS: Record<AppointmentStatus, string> = {
  neu: "Neu",
  kontaktiert: "Kontaktiert",
  termin_bestaetigt: "Termin bestätigt",
  abgeschlossen: "Abgeschlossen",
};

/** Vollständiger Datensatz, wie er in Supabase gespeichert wird. */
export type Appointment = {
  id: string;
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  service: string;
  preferred_date: string | null;
  message: string | null;
  status: AppointmentStatus;
  ai_reply: string | null;
  created_at: string;
};

/** Eingabe-Daten aus dem Formular (vor dem Speichern). */
export type AppointmentInput = {
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  service: string;
  preferred_date?: string;
  message?: string;
};
