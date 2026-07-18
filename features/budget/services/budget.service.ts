import { apiClient } from "@/lib/api-client";
import type { ApiResponse } from "@/lib/api-types";
import type { BudgetSummary } from "../types/budget.types";

export const budgetService = {
  async get(tripId: string): Promise<BudgetSummary> {
    const { data } = await apiClient.get<ApiResponse<BudgetSummary>>(
      `/trips/${tripId}/budget`,
    );
    return data.data;
  },
};