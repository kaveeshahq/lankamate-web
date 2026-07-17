export interface ItineraryActivity {
  id: string;
  title: string;
  description: string | null;
  timeOfDay: "MORNING" | "AFTERNOON" | "EVENING" | null;
  category: string | null;
  orderIndex: number;
  locationName: string | null;
  latitude: number | null;
  longitude: number | null;
  estimatedCost: number | null;
  tip: string | null;
}

export interface ItineraryDay {
  id: string;
  dayNumber: number;
  date: string | null;
  title: string | null;
  summary: string | null;
  activities: ItineraryActivity[];
}

export interface Itinerary {
  id: string;
  tripId: string;
  overview: string | null;
  generatedBy: string | null;
  days: ItineraryDay[];
}