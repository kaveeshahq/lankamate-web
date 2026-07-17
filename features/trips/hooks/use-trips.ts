"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AxiosError } from "axios";
import { tripService } from "../services/trip.service";
import type { CreateTripPayload } from "../types/trip.types";

const TRIPS_KEY = ["trips"];

export function useTrips() {
  return useQuery({
    queryKey: TRIPS_KEY,
    queryFn: tripService.list,
  });
}

export function useTrip(id: string) {
  return useQuery({
    queryKey: ["trips", id],
    queryFn: () => tripService.getById(id),
    enabled: Boolean(id),
  });
}

export function useCreateTrip() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateTripPayload) => tripService.create(payload),
    onSuccess: (trip) => {
      queryClient.invalidateQueries({ queryKey: TRIPS_KEY });
      toast.success("Trip created!");
      router.push(`/trips/${trip.id}`);
    },
    onError: (error) => {
      const msg =
        error instanceof AxiosError
          ? error.response?.data?.message ?? "Could not create trip"
          : "Could not create trip";
      toast.error(msg);
    },
  });
}

export function useDeleteTrip() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => tripService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TRIPS_KEY });
      toast.success("Trip deleted");
    },
    onError: () => toast.error("Could not delete trip"),
  });
}