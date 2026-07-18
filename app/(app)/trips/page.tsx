"use client";

import Link from "next/link";
import { Plus, Compass } from "lucide-react";
import { useTrips } from "@/features/trips/hooks/use-trips";
import { TripCard } from "@/features/trips/components/trip-card";
import { TripsEmptyState } from "@/features/trips/components/trips-empty-state";

export default function TripsPage() {
  const { data: trips, isLoading, isError } = useTrips();

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      {/* Header banner */}
      <div className="from-primary to-primary/80 relative mb-10 overflow-hidden rounded-3xl bg-gradient-to-br p-8 text-white">
        <div className="bg-accent/20 pointer-events-none absolute -right-16 -top-16 size-64 rounded-full blur-3xl" />
        <div className="relative flex items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-white/80">
              <Compass className="size-5" />
              <span className="text-sm font-medium">Your journeys</span>
            </div>
            <h1 className="mt-2 text-4xl font-bold tracking-tight">My Trips</h1>
            <p className="mt-1 text-white/85">
              {trips?.length
                ? `${trips.length} trip${trips.length > 1 ? "s" : ""} planned`
                : "Start planning your Sri Lankan adventure."}
            </p>
          </div>
          <Link
            href="/trips/new"
            className="bg-white text-primary hover:bg-white/90 hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold shadow-lg transition-all sm:inline-flex"
          >
            <Plus className="size-4" />
            New trip
          </Link>
        </div>
      </div>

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
  );
}