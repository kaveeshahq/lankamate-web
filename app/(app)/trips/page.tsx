"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTrips } from "@/features/trips/hooks/use-trips";
import { TripCard } from "@/features/trips/components/trip-card";
import { TripsEmptyState } from "@/features/trips/components/trips-empty-state";

export default function TripsPage() {
  const { data: trips, isLoading, isError } = useTrips();

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">My Trips</h1>
          <p className="text-muted-foreground mt-1">
            Your Sri Lankan journeys, all in one place.
          </p>
        </div>
        <Button asChild>
          <Link href="/trips/new">
            <Plus className="mr-1 size-4" />
            New trip
          </Link>
        </Button>
      </div>

      <div className="mt-10">
        {isLoading && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-muted/50 h-52 animate-pulse rounded-2xl" />
            ))}
          </div>
        )}

        {isError && (
          <div className="text-muted-foreground py-20 text-center">
            Couldn&apos;t load your trips. Please refresh to try again.
          </div>
        )}

        {trips && trips.length === 0 && <TripsEmptyState />}

        {trips && trips.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {trips.map((trip, i) => (
              <TripCard key={trip.id} trip={trip} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}