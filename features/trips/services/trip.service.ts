import { apiClient } from "@/lib/api-client";
import type { ApiResponse } from "@/lib/api-types";
import type { CreateTripPayload, Trip } from "../types/trip.types";

export const tripService = {
  async list(): Promise<Trip[]> {
    const { data } = await apiClient.get<ApiResponse<Trip[]>>("/trips");
    return data.data;
  },

  async getById(id: string): Promise<Trip> {
    const { data } = await apiClient.get<ApiResponse<Trip>>(`/trips/${id}`);
    return data.data;
  },

  async create(payload: CreateTripPayload): Promise<Trip> {
    const { data } = await apiClient.post<ApiResponse<Trip>>("/trips", payload);
    return data.data;
  },

  async remove(id: string): Promise<void> {
    await apiClient.delete(`/trips/${id}`);
  },
};