export interface CategoryBreakdown {
  category: string;
  amount: number;
  count: number;
}

export interface DayBreakdown {
  dayNumber: number;
  title: string | null;
  amount: number;
}

export interface BudgetSummary {
  totalBudget: number | null;
  currency: string;
  estimatedTotal: number;
  remaining: number | null;
  activityCount: number;
  byCategory: CategoryBreakdown[];
  byDay: DayBreakdown[];
}