import type { Itinerary } from "../types/itinerary.types";
import type { Trip } from "@/features/trips/types/trip.types";

const TIME_EMOJI: { [key: string]: string } = {
  MORNING: "🌅",
  AFTERNOON: "☀️",
  EVENING: "🌙",
};

/**
 * Renders an itinerary as plain text for pasting into WhatsApp, email, or notes.
 *
 * Markdown headings don't survive most chat apps, so hierarchy comes from
 * spacing, emoji, and simple separators instead.
 */
export function itineraryToText(trip: Trip, itinerary: Itinerary): string {
  const out: string[] = [];

  out.push(trip.title.toUpperCase());

  const meta = [
    `${formatDate(trip.startDate)} – ${formatDate(trip.endDate)}`,
    `${trip.durationDays} days`,
    trip.baseLocationName,
  ]
    .filter(Boolean)
    .join(" · ");
  out.push(meta);

  if (trip.totalBudget != null) {
    out.push(`Budget: ${trip.currency} ${trip.totalBudget.toLocaleString()}`);
  }

  if (itinerary.overview) {
    out.push("");
    out.push(itinerary.overview);
  }

  for (const day of itinerary.days ?? []) {
    out.push("");
    out.push("―――――――――――――――――");
    out.push(
      day.title ? `DAY ${day.dayNumber} — ${day.title}` : `DAY ${day.dayNumber}`,
    );
    if (day.date) out.push(formatDate(day.date));
    out.push("");

    for (const act of day.activities ?? []) {
      const emoji = act.timeOfDay ? TIME_EMOJI[act.timeOfDay] : "📍";
      const cost =
        act.estimatedCost != null
          ? `  (${trip.currency} ${act.estimatedCost})`
          : "";
      out.push(`${emoji} ${act.title}${cost}`);

      if (act.locationName) out.push(`   ${act.locationName}`);
      if (act.description) out.push(`   ${act.description}`);
      if (act.tip) out.push(`   💡 ${act.tip}`);
      out.push("");
    }
  }

  out.push("―――――――――――――――――");
  out.push("Emergency: Police 119 · Ambulance 1990 · Tourism 1912");
  out.push("");
  out.push("Planned with LankaMate");
  out.push("https://lankamate-web.vercel.app");

  return out.join("\n");
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
}