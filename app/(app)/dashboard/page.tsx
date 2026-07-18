"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTrips } from "@/features/trips/hooks/use-trips";
import { TripCard } from "@/features/trips/components/trip-card";
import { TripsEmptyState } from "@/features/trips/components/trips-empty-state";
import { DashboardHero } from "@/features/dashboard/components/dashboard-hero";
import { DashboardStats } from "@/features/dashboard/components/dashboard-stats";

export default function DashboardPage() {
  const { data: trips, isLoading } = useTrips();
  const recent = (trips ?? []).slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-6 py-8">
      <DashboardHero />

      {trips && trips.length > 0 && <DashboardStats trips={trips} />}

      <div>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight">Recent trips</h2>
          {trips && trips.length > 0 && (
            <Link
              href="/trips"
              className="text-primary hover:text-primary/80 inline-flex items-center gap-1 text-sm font-medium"
            >
              View all
              <ArrowRight className="size-4" />
            </Link>
          )}
        </div>

        {isLoading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-muted/50 h-52 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : recent.length === 0 ? (
          <TripsEmptyState />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((trip, i) => (
              <TripCard key={trip.id} trip={trip} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}