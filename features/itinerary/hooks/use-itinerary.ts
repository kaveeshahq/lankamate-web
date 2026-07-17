"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { AxiosError } from "axios";
import { itineraryService } from "../services/itinerary.service";

export function useItinerary(tripId: string) {
  return useQuery({
    queryKey: ["itinerary", tripId],
    queryFn: () => itineraryService.get(tripId),
    enabled: Boolean(tripId),
    retry: false,
  });
}

export function useGenerateItinerary(tripId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => itineraryService.generate(tripId),
    onSuccess: (data) => {
      queryClient.setQueryData(["itinerary", tripId], data);
      toast.success("Your itinerary is ready!");
    },
    onError: (error) => {
      const msg =
        error instanceof AxiosError
          ? error.response?.data?.message ?? "Could not generate itinerary"
          : "Could not generate itinerary";
      toast.error(msg);
    },
  });
}