"use client";

import { motion } from "framer-motion";
import { MapPin, Lightbulb, Sun, Sunset, Moon } from "lucide-react";
import type { ItineraryActivity } from "../types/itinerary.types";

type TimeMeta = { label: string; icon: React.ReactNode; className: string };

const TIME_META: { [key: string]: TimeMeta } = {
  MORNING: {
    label: "Morning",
    icon: <Sun className="size-4" />,
    className: "bg-secondary/15 text-secondary",
  },
  AFTERNOON: {
    label: "Afternoon",
    icon: <Sunset className="size-4" />,
    className: "bg-primary/15 text-primary",
  },
  EVENING: {
    label: "Evening",
    icon: <Moon className="size-4" />,
    className: "bg-accent/15 text-accent",
  },
};

export function ActivityCard({
  activity,
  index,
}: {
  activity: ItineraryActivity;
  index: number;
}) {
  const time = activity.timeOfDay
    ? TIME_META[activity.timeOfDay]
    : TIME_META.MORNING;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      className="relative pl-8"
    >
      <span className="bg-primary absolute left-0 top-2 size-3 rounded-full ring-4 ring-primary/15" />
      <span className="bg-border absolute left-[5px] top-5 h-full w-px" />

      <div className="bg-card rounded-2xl border p-5 shadow-sm transition-shadow hover:shadow-md">
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${time.className}`}
          >
            {time.icon}
            {time.label}
          </span>
          {activity.category && (
            <span className="bg-muted text-muted-foreground rounded-full px-2.5 py-1 text-xs">
              {activity.category.toLowerCase()}
            </span>
          )}
          {activity.estimatedCost != null && (
            <span className="text-muted-foreground ml-auto text-sm font-medium">
              ~${activity.estimatedCost}
            </span>
          )}
        </div>

        <h4 className="mt-3 text-lg font-semibold tracking-tight">
          {activity.title}
        </h4>

        {activity.description && (
          <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
            {activity.description}
          </p>
        )}

        {activity.locationName && (
          <div className="text-muted-foreground mt-3 flex items-center gap-1.5 text-sm">
            <MapPin className="size-4" />
            {activity.locationName}
          </div>
        )}

        {activity.tip && (
          <div className="bg-secondary/10 mt-3 flex items-start gap-2 rounded-xl p-3">
            <Lightbulb className="text-secondary mt-0.5 size-4 shrink-0" />
            <p className="text-foreground/80 text-sm">{activity.tip}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}