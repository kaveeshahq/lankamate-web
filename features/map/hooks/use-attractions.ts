"use client";

import { useQuery } from "@tanstack/react-query";
import { attractionService } from "../services/attraction.service";

export function useAttractions(type?: string) {
  return useQuery({
    queryKey: ["attractions", type ?? "all"],
    queryFn: () => attractionService.list(type),
  });
}

export function useNearbyAttractions(
  lat: number | null,
  lng: number | null,
  radiusKm = 50,
) {
  return useQuery({
    queryKey: ["attractions", "nearby", lat, lng, radiusKm],
    queryFn: () => attractionService.nearby(lat!, lng!, radiusKm),
    enabled: lat != null && lng != null,
  });
}