import { apiClient } from "@/lib/api-client";
import type { ApiResponse } from "@/lib/api-types";
import type { Attraction } from "../types/attraction.types";

export const attractionService = {
  async list(type?: string): Promise<Attraction[]> {
    const { data } = await apiClient.get<ApiResponse<Attraction[]>>(
      "/attractions",
      { params: type ? { type } : undefined },
    );
    return data.data;
  },

  async nearby(
    lat: number,
    lng: number,
    radiusKm = 50,
  ): Promise<Attraction[]> {
    const { data } = await apiClient.get<ApiResponse<Attraction[]>>(
      "/attractions/nearby",
      { params: { lat, lng, radiusKm } },
    );
    return data.data;
  },
};