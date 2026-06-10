"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { appointmentSchema, type AppointmentSchema } from "@/lib/validation";
import { serviceOptions } from "@/lib/content";

export function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentSchema>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      phone: "",
      email: "",
      service: "",
      preferred_date: "",
      message: "",
    },
  });

  const selectedService = watch("service");

  async function onSubmit(values: AppointmentSchema) {
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error ?? "Etwas ist schiefgelaufen.");
      }

      setSubmitted(true);
      reset();
      toast.success("Anfrage gesendet!", {
        description: "Sie erhalten in Kürze eine Bestätigung per E-Mail.",
      });
    } catch (err) {
      toast.error("Senden fehlgeschlagen", {
        description:
          err instanceof Error
            ? err.message
            : "Bitte versuchen Sie es erneut oder rufen Sie uns an.",
      });
    }
  }

  // Erfolgs-Ansicht nach dem Absenden
  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-10 text-center shadow-sm">
        <CheckCircle2 className="h-14 w-14 text-gold" />
        <h3 className="mt-4 text-2xl font-semibold">Vielen Dank!</h3>
        <p className="mt-2 max-w-sm text-muted-foreground">
          Ihre Anfrage ist bei uns eingegangen. Sie erhalten gleich eine
          Bestätigung per E-Mail – wir melden uns schnellstmöglich persönlich.
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => setSubmitted(false)}
        >
          Weitere Anfrage stellen
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-border bg-card p-7 shadow-sm sm:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Vorname" error={errors.first_name?.message}>
          <Input placeholder="Max" {...register("first_name")} />
        </Field>
        <Field label="Nachname" error={errors.last_name?.message}>
          <Input placeholder="Mustermann" {...register("last_name")} />
        </Field>
        <Field label="Telefon" error={errors.phone?.message}>
          <Input
            type="tel"
            placeholder="+49 170 1234567"
            {...register("phone")}
          />
        </Field>
        <Field label="E-Mail" error={errors.email?.message}>
          <Input
            type="email"
            placeholder="max@beispiel.de"
            {...register("email")}
          />
        </Field>

        <Field label="Gewünschte Leistung" error={errors.service?.message}>
          <Select
            value={selectedService}
            onValueChange={(v) =>
              setValue("service", v, { shouldValidate: true })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Bitte wählen" />
            </SelectTrigger>
            <SelectContent>
              {serviceOptions.map((opt) => (
                <SelectItem key={opt} value={opt}>
                  {opt}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>

        <Field label="Wunschdatum (optional)" error={errors.preferred_date?.message}>
          <Input type="date" {...register("preferred_date")} />
        </Field>
      </div>

      <div className="mt-5">
        <Field label="Nachricht (optional)" error={errors.message?.message}>
          <Textarea
            placeholder="Erzählen Sie uns von Ihrem Wunschlook, gewünschte Uhrzeit, Fragen ..."
            {...register("message")}
          />
        </Field>
      </div>

      <Button
        type="submit"
        variant="gold"
        size="lg"
        className="mt-7 w-full"
        disabled={isSubmitting}
      >
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {isSubmitting ? "Wird gesendet ..." : "Terminanfrage absenden"}
      </Button>

      <p className="mt-4 text-center text-xs text-muted-foreground">
        Mit dem Absenden stimmen Sie der Verarbeitung Ihrer Daten zur
        Bearbeitung der Anfrage zu.
      </p>
    </form>
  );
}

/** Kleines Feld-Wrapper-Helper mit Label und Fehleranzeige. */
function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label>{label}</Label>
      {children}
      {error && <span className="text-xs text-destructive">{error}</span>}
    </div>
  );
}
