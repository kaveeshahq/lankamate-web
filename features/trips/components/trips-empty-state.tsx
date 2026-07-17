"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export function TripsEmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mx-auto max-w-md py-20 text-center"
    >
      <div className="bg-primary/10 text-primary mx-auto flex size-16 items-center justify-center rounded-2xl">
        <Compass className="size-8" />
      </div>
      <h2 className="mt-6 text-2xl font-semibold tracking-tight">No trips yet</h2>
      <p className="text-muted-foreground mt-2">
        Plan your first Sri Lankan adventure and let LankaMate craft a
        personalized day-by-day itinerary just for you.
      </p>
      <Button asChild size="lg" className="mt-8">
        <Link href="/trips/new">Plan your first trip</Link>
      </Button>
    </motion.div>
  );
}