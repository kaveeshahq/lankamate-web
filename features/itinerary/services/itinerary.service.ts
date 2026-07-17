import { apiClient } from "@/lib/api-client";
import type { ApiResponse } from "@/lib/api-types";
import type { Itinerary } from "../types/itinerary.types";

export const itineraryService = {
  async get(tripId: string): Promise<Itinerary> {
    const { data } = await apiClient.get<ApiResponse<Itinerary>>(
      `/trips/${tripId}/itinerary`,
    );
    return data.data;
  },

  async generate(tripId: string): Promise<Itinerary> {
    const { data } = await apiClient.post<ApiResponse<Itinerary>>(
      `/trips/${tripId}/itinerary/generate`,
    );
    return data.data;
  },
};