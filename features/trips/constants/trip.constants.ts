import type { Interest, TravelStyle, TripStatus } from "../types/trip.types";

export const INTERESTS: { value: Interest; label: string; emoji: string }[] = [
  { value: "BEACHES", label: "Beaches", emoji: "🏖️" },
  { value: "CULTURE", label: "Culture", emoji: "🏛️" },
  { value: "WILDLIFE", label: "Wildlife", emoji: "🐘" },
  { value: "HIKING", label: "Hiking", emoji: "🥾" },
  { value: "FOOD", label: "Food", emoji: "🍛" },
  { value: "HISTORY", label: "History", emoji: "📜" },
  { value: "ADVENTURE", label: "Adventure", emoji: "🪂" },
  { value: "WELLNESS", label: "Wellness", emoji: "🧘" },
  { value: "NIGHTLIFE", label: "Nightlife", emoji: "🌃" },
  { value: "SHOPPING", label: "Shopping", emoji: "🛍️" },
  { value: "NATURE", label: "Nature", emoji: "🌿" },
  { value: "RELIGIOUS_SITES", label: "Temples", emoji: "🛕" },
];

export const TRAVEL_STYLES: {
  value: TravelStyle;
  label: string;
  description: string;
}[] = [
  { value: "BUDGET", label: "Budget", description: "Hostels, street food, local buses" },
  { value: "BALANCED", label: "Balanced", description: "Comfortable mid-range mix" },
  { value: "LUXURY", label: "Luxury", description: "Premium stays and experiences" },
];

type StatusStyle = { label: string; className: string };

export const STATUS_STYLES: { [key in TripStatus]: StatusStyle } = {
  PLANNING: { label: "Planning", className: "bg-secondary/15 text-secondary" },
  ACTIVE: { label: "Active", className: "bg-accent/15 text-accent" },
  COMPLETED: { label: "Completed", className: "bg-muted text-muted-foreground" },
};

export function interestMeta(value: Interest) {
  return INTERESTS.find((i) => i.value === value);
}