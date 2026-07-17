"use client";

import { motion } from "framer-motion";
import { Sparkles, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const LOADING_MESSAGES = [
  "Studying your interests…",
  "Mapping the best routes…",
  "Checking opening hours & travel time…",
  "Balancing your budget…",
  "Adding local tips…",
  "Crafting your perfect journey…",
];

export function GeneratePanel({
  onGenerate,
  isPending,
  hasExisting,
}: {
  onGenerate: () => void;
  isPending: boolean;
  hasExisting: boolean;
}) {
  if (isPending) {
    return (
      <div className="bg-primary/5 border-primary/10 flex flex-col items-center rounded-3xl border px-6 py-16 text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="bg-primary text-white flex size-16 items-center justify-center rounded-2xl"
        >
          <Wand2 className="size-7" />
        </motion.div>
        <h3 className="mt-6 text-xl font-semibold">
          Your AI guide is planning…
        </h3>
        <div className="mt-4 h-6 overflow-hidden">
          <motion.div
            animate={{ y: ["0%", "-100%", "-200%", "-300%", "-400%", "-500%"] }}
            transition={{
              duration: 12,
              times: [0, 0.2, 0.4, 0.6, 0.8, 1],
              repeat: Infinity,
            }}
          >
            {LOADING_MESSAGES.map((m) => (
              <p key={m} className="text-muted-foreground flex h-6 items-center justify-center text-sm">
                {m}
              </p>
            ))}
          </motion.div>
        </div>
        <p className="text-muted-foreground/70 mt-4 text-xs">
          This can take up to a minute — great plans take a moment.
        </p>
      </div>
    );
  }

  return (
    <div className="from-primary/10 via-accent/5 border-primary/10 relative overflow-hidden rounded-3xl border bg-gradient-to-br to-transparent px-6 py-16 text-center">
      <div className="bg-primary/10 text-primary mx-auto flex size-16 items-center justify-center rounded-2xl">
        <Sparkles className="size-7" />
      </div>
      <h3 className="mt-6 text-2xl font-bold tracking-tight">
        {hasExisting ? "Regenerate your itinerary" : "Let AI plan your trip"}
      </h3>
      <p className="text-muted-foreground mx-auto mt-2 max-w-md">
        LankaMate will build a personalized day-by-day plan from your dates,
        budget, interests, and travel style.
      </p>
      <Button size="lg" className="mt-8" onClick={onGenerate}>
        <Sparkles className="mr-2 size-4" />
        {hasExisting ? "Regenerate itinerary" : "Generate itinerary"}
      </Button>
    </div>
  );
}