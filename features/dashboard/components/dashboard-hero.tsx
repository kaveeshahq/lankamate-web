"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Plus, Sparkles } from "lucide-react";
import { useAuthStore } from "@/store/auth-store";
import { SmartImage } from "@/components/marketing/smart-image";

function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export function DashboardHero() {
  const user = useAuthStore((s) => s.user);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-3xl"
    >
      <div className="relative h-64 sm:h-72">
        <SmartImage
          src="/dashboard/hero.jpg"
          alt="Sri Lanka landscape"
          label="LankaMate"
          sizes="100vw"
        />
        <div className="from-primary/90 via-primary/70 absolute inset-0 bg-gradient-to-r to-transparent" />
      </div>

      <div className="absolute inset-0 flex flex-col justify-center p-8 sm:p-10">
        <p className="text-white/80">{greeting()},</p>
        <h1 className="mt-1 text-4xl font-bold tracking-tight text-white">
          {user?.name ?? "Traveller"}
        </h1>
        <p className="mt-3 max-w-md text-white/85">
          Ready for your next adventure? Let LankaMate craft a personalized
          Sri Lankan journey in minutes.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/trips/new"
            className="bg-white text-primary hover:bg-white/90 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold shadow-lg transition-all"
          >
            <Plus className="size-4" />
            Plan a new trip
          </Link>
          <Link
            href="/trips"
            className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/25"
          >
            <Sparkles className="size-4" />
            My trips
          </Link>
        </div>
      </div>
    </motion.div>
  );
}