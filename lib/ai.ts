import Anthropic from "@anthropic-ai/sdk";
import { salon } from "./salon-config";
import type { AppointmentInput } from "@/types/appointment";

/**
 * KI-Antwortsystem.
 * Analysiert eine eingehende Terminanfrage und erzeugt eine professionelle,
 * freundliche Bestätigungsantwort über die Claude API (claude-opus-4-8).
 *
 * Robust gestaltet: Falls kein API-Key vorhanden ist oder der Aufruf
 * fehlschlägt, wird auf eine solide Standard-Antwort zurückgegriffen,
 * damit der Kunde IMMER eine Bestätigung erhält.
 */
export async function generateAiReply(
  data: AppointmentInput
): Promise<string> {
  const fallback = buildFallbackReply(data);

  if (!process.env.ANTHROPIC_API_KEY) {
    return fallback;
  }

  try {
    const client = new Anthropic();

    const dateText = data.preferred_date
      ? `Wunschtermin: ${data.preferred_date}`
      : "Kein konkreter Wunschtermin angegeben";

    const userMessage = [
      `Eine neue Kundenanfrage ist eingegangen:`,
      `Name: ${data.first_name} ${data.last_name}`,
      `Gewünschte Leistung: ${data.service}`,
      dateText,
      data.message ? `Nachricht des Kunden: "${data.message}"` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const message = await client.messages.create({
      // Opus 4.8: kurze, hochwertige Textgenerierung – ohne Extended Thinking
      // (für diese Aufgabe nicht nötig; adaptive Thinking wird vom aktuell
      //  installierten SDK-Typ noch nicht abgebildet).
      model: "claude-opus-4-8",
      max_tokens: 1024,
      system: [
        `Du bist die freundliche, professionelle Empfangs-Assistenz des Friseursalons "${salon.name}".`,
        `Formuliere eine kurze, herzliche Bestätigungs-E-Mail an den Kunden auf Deutsch (Sie-Form).`,
        `Anforderungen:`,
        `- Danke für die Anfrage.`,
        `- Bestätige, dass der Wunschtermin geprüft wird und sich der Salon zeitnah meldet.`,
        `- Nenne eine realistische Dauer/Hinweis passend zur Leistung (z. B. Balayage 2–3 Stunden, Herrenhaarschnitt 30–45 Min, Coloration 2–3 Std).`,
        `- Maximal 90 Wörter, warmer aber edler Ton.`,
        `- KEINE Betreffzeile, KEINE Platzhalter wie [Name], KEINE Unterschrift mit Telefonnummer (die fügt das System an).`,
        `- Sprich den Kunden mit Vornamen + Nachnamen oder höflich an.`,
        `Gib NUR den Fließtext der Nachricht zurück.`,
      ].join("\n"),
      messages: [{ role: "user", content: userMessage }],
    });

    const text = message.content
      .filter((b) => b.type === "text")
      .map((b) => (b as Anthropic.TextBlock).text)
      .join("\n")
      .trim();

    return text || fallback;
  } catch (error) {
    console.error("KI-Antwort konnte nicht generiert werden:", error);
    return fallback;
  }
}

/** Solide, statische Standard-Antwort als Sicherheitsnetz. */
function buildFallbackReply(data: AppointmentInput): string {
  const durations: Record<string, string> = {
    Balayage: "Für eine Balayage planen wir in der Regel 2–3 Stunden ein.",
    Coloration: "Für eine Coloration planen wir 2–3 Stunden ein.",
    Herrenhaarschnitt: "Ein Herrenhaarschnitt dauert ca. 30–45 Minuten.",
    Damenhaarschnitt: "Ein Damenhaarschnitt dauert ca. 45–60 Minuten.",
  };
  const durationHint = durations[data.service] ?? "";

  return [
    `Vielen Dank für Ihre Anfrage, ${data.first_name} ${data.last_name}.`,
    `Wir prüfen Ihren Wunschtermin für „${data.service}“ und melden uns schnellstmöglich persönlich bei Ihnen.`,
    durationHint,
    `Wir freuen uns auf Ihren Besuch!`,
  ]
    .filter(Boolean)
    .join(" ");
}
