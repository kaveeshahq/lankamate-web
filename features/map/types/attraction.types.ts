export interface Attraction {
  id: string;
  name: string;
  description: string | null;
  type: string;
  region: string;
  latitude: number;
  longitude: number;
  rating: number | null;
  entryFee: number | null;
  bestTime: string | null;
  tip: string | null;
  imageUrl: string | null;
}

/** Display metadata per attraction type: label + emoji marker. */
export const TYPE_META: { [key: string]: { label: string; emoji: string } } = {
  BEACH: { label: "Beach", emoji: "🏖️" },
  TEMPLE: { label: "Temple", emoji: "🛕" },
  FORTRESS: { label: "Fortress", emoji: "🏰" },
  NATIONAL_PARK: { label: "National Park", emoji: "🐘" },
  WATERFALL: { label: "Waterfall", emoji: "💦" },
  VIEWPOINT: { label: "Viewpoint", emoji: "🌄" },
  HIKE: { label: "Hike", emoji: "🥾" },
  MUSEUM: { label: "Heritage", emoji: "🏛️" },
  CITY: { label: "City", emoji: "🏙️" },
  TEA_ESTATE: { label: "Tea Estate", emoji: "🍃" },
  WILDLIFE: { label: "Wildlife", emoji: "🐆" },
  SURF_SPOT: { label: "Surf", emoji: "🏄" },
  OTHER: { label: "Other", emoji: "📍" },
};

export function typeMeta(type: string) {
  return TYPE_META[type] ?? TYPE_META.OTHER;
}