"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Itinerary } from "../types/itinerary.types";
import { ActivityCard } from "./activity-card";

export function DayTabs({ itinerary }: { itinerary: Itinerary }) {
  const [active, setActive] = useState(0);
  const days = itinerary.days ?? [];
  const day = days[active];

  return (
    <div>
      {itinerary.overview && (
        <div className="bg-primary/5 border-primary/10 mb-8 rounded-2xl border p-6">
          <p className="text-foreground/80 leading-relaxed">
            {itinerary.overview}
          </p>
        </div>
      )}

      <div className="mb-8 flex flex-wrap gap-2">
        {days.map((d, i) => (
          <button
            key={d.id}
            onClick={() => setActive(i)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
              active === i
                ? "bg-primary text-white shadow-sm"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            Day {d.dayNumber}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
        >
          {day && (
            <>
              <div className="mb-6">
                <h3 className="text-2xl font-bold tracking-tight">
                  {day.title ?? `Day ${day.dayNumber}`}
                </h3>
                {day.summary && (
                  <p className="text-muted-foreground mt-1">{day.summary}</p>
                )}
              </div>

              <div className="space-y-4">
                {day.activities.map((a, i) => (
                  <ActivityCard key={a.id} activity={a} index={i} />
                ))}
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}