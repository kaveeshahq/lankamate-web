"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Calendar, Wallet } from "lucide-react";
import type { Trip } from "../types/trip.types";
import { STATUS_STYLES, interestMeta } from "../constants/trip.constants";

function formatDateRange(start: string, end: string): string {
  const opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" };
  const s = new Date(start).toLocaleDateString("en-US", opts);
  const e = new Date(end).toLocaleDateString("en-US", opts);
  return `${s} – ${e}`;
}

export function TripCard({ trip, index }: { trip: Trip; index: number }) {
  const status = STATUS_STYLES[trip.status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.06, ease: "easeOut" }}
    >
      <Link href={`/trips/${trip.id}`}>
        <div className="group bg-card hover:border-primary/40 relative overflow-hidden rounded-2xl border p-6 transition-all hover:shadow-lg">
          <span
            className={`absolute right-4 top-4 rounded-full px-2.5 py-1 text-xs font-medium ${status.className}`}
          >
            {status.label}
          </span>

          <h3 className="group-hover:text-primary pr-20 text-xl font-semibold tracking-tight transition-colors">
            {trip.title}
          </h3>

          <div className="text-muted-foreground mt-4 space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="size-4" />
              <span>
                {formatDateRange(trip.startDate, trip.endDate)} ·{" "}
                {trip.durationDays} days
              </span>
            </div>
            {trip.baseLocationName && (
              <div className="flex items-center gap-2">
                <MapPin className="size-4" />
                <span>{trip.baseLocationName}</span>
              </div>
            )}
            {trip.totalBudget != null && (
              <div className="flex items-center gap-2">
                <Wallet className="size-4" />
                <span>
                  {trip.currency} {trip.totalBudget.toLocaleString()}
                </span>
              </div>
            )}
          </div>

          {trip.interests.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-1.5">
              {trip.interests.slice(0, 4).map((i) => {
                const meta = interestMeta(i);
                return (
                  <span key={i} className="bg-muted rounded-full px-2.5 py-1 text-xs">
                    {meta?.emoji} {meta?.label}
                  </span>
                );
              })}
              {trip.interests.length > 4 && (
                <span className="bg-muted text-muted-foreground rounded-full px-2.5 py-1 text-xs">
                  +{trip.interests.length - 4}
                </span>
              )}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}