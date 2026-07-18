"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useBudget } from "@/features/budget/hooks/use-budget";
import { BudgetDashboard } from "@/features/budget/components/budget-dashboard";

export default function BudgetPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data: budget, isLoading, isError } = useBudget(id);

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <Link
        href={`/trips/${id}`}
        className="text-muted-foreground hover:text-foreground mb-6 inline-flex items-center gap-1 text-sm"
      >
        <ArrowLeft className="size-4" />
        Back to trip
      </Link>

      <h1 className="mb-8 text-3xl font-bold tracking-tight">Budget breakdown</h1>

      {isLoading && (
        <div className="bg-muted/50 h-96 animate-pulse rounded-2xl" />
      )}

      {isError && (
        <div className="bg-card rounded-2xl border p-10 text-center">
          <p className="text-muted-foreground">
            Generate an itinerary first to see your budget breakdown.
          </p>
          <Link
            href={`/trips/${id}`}
            className="text-primary mt-4 inline-block font-medium"
          >
            Go to trip
          </Link>
        </div>
      )}

      {budget && <BudgetDashboard budget={budget} />}
    </div>
  );
}