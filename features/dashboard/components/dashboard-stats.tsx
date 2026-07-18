"use client";

import { motion } from "framer-motion";
import { MapPin, CalendarDays, Compass } from "lucide-react";
import type { Trip } from "@/features/trips/types/trip.types";

export function DashboardStats({ trips }: { trips: Trip[] }) {
  const totalTrips = trips.length;
  const totalDays = trips.reduce((sum, t) => sum + t.durationDays, 0);
  const planning = trips.filter((t) => t.status === "PLANNING").length;

  const stats = [
    {
      label: "Trips planned",
      value: totalTrips,
      icon: <Compass className="size-5" />,
      className: "bg-primary/10 text-primary",
    },
    {
      label: "Days of adventure",
      value: totalDays,
      icon: <CalendarDays className="size-5" />,
      className: "bg-secondary/10 text-secondary",
    },
    {
      label: "In planning",
      value: planning,
      icon: <MapPin className="size-5" />,
      className: "bg-accent/10 text-accent",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.08 }}
          className="bg-card flex items-center gap-4 rounded-2xl border p-5"
        >
          <span
            className={`flex size-11 items-center justify-center rounded-xl ${s.className}`}
          >
            {s.icon}
          </span>
          <div>
            <p className="text-2xl font-bold">{s.value}</p>
            <p className="text-muted-foreground text-sm">{s.label}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}