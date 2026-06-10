import { z } from "zod";

/**
 * Zod-Schema für die Terminanfrage.
 * Wird sowohl im Client-Formular als auch serverseitig in der API genutzt.
 */
export const appointmentSchema = z.object({
  first_name: z
    .string()
    .min(2, "Bitte gib deinen Vornamen an.")
    .max(80),
  last_name: z
    .string()
    .min(2, "Bitte gib deinen Nachnamen an.")
    .max(80),
  phone: z
    .string()
    .min(6, "Bitte gib eine gültige Telefonnummer an.")
    .max(40),
  email: z.string().email("Bitte gib eine gültige E-Mail-Adresse an."),
  service: z.string().min(1, "Bitte wähle eine Leistung."),
  preferred_date: z.string().optional().or(z.literal("")),
  message: z.string().max(2000).optional().or(z.literal("")),
});

export type AppointmentSchema = z.infer<typeof appointmentSchema>;
