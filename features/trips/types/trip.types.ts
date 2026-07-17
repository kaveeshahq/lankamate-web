export type TravelStyle = "BUDGET" | "BALANCED" | "LUXURY";
export type TripStatus = "PLANNING" | "ACTIVE" | "COMPLETED";

export type Interest =
  | "BEACHES"
  | "CULTURE"
  | "WILDLIFE"
  | "HIKING"
  | "FOOD"
  | "HISTORY"
  | "ADVENTURE"
  | "WELLNESS"
  | "NIGHTLIFE"
  | "SHOPPING"
  | "NATURE"
  | "RELIGIOUS_SITES";

export interface Trip {
  id: string;
  title: string;
  description: string | null;
  startDate: string;
  endDate: string;
  durationDays: number;
  baseLocationName: string | null;
  baseLatitude: number | null;
  baseLongitude: number | null;
  totalBudget: number | null;
  currency: string;
  travelStyle: TravelStyle;
  status: TripStatus;
  interests: Interest[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateTripPayload {
  title: string;
  description?: string;
  startDate: string;
  endDate: string;
  baseLocationName?: string;
  totalBudget?: number;
  currency?: string;
  travelStyle?: TravelStyle;
  interests?: Interest[];
}