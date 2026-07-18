"use client";

import { useQuery } from "@tanstack/react-query";
import { budgetService } from "../services/budget.service";

export function useBudget(tripId: string) {
  return useQuery({
    queryKey: ["budget", tripId],
    queryFn: () => budgetService.get(tripId),
    enabled: Boolean(tripId),
    retry: false,
  });
}