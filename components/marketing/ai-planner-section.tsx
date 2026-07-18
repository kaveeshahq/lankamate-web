"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  MapPin,
  CalendarDays,
  Wallet,
  Heart,
  ArrowRight,
  Wand2,
} from "lucide-react";
import { useAuthStore } from "@/store/auth-store";

const INPUTS = [
  { icon: <MapPin className="size-4" />, label: "Where", value: "Colombo base" },
  { icon: <CalendarDays className="size-4" />, label: "When", value: "7 days in August" },
  { icon: <Wallet className="size-4" />, label: "Budget", value: "$1,500 · Balanced" },
  { icon: <Heart className="size-4" />, label: "Interests", value: "Beaches · Culture · Food" },
];

const OUTPUT = [
  { day: "Day 1", title: "Colombo's coastal charms", cost: "$40" },
  { day: "Day 2", title: "Galle Fort & ocean views", cost: "$40" },
  { day: "Day 3", title: "Kandy's sacred heart", cost: "$47" },
];

export function AiPlannerSection() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const href = isAuthenticated ? "/trips/new" : "/register";

  return (
    <section id="planner" className="relative overflow-hidden py-24">
      {/* Ambient gradient background */}
      <div className="from-primary via-primary/95 to-accent/80 absolute inset-0 bg-gradient-to-br" />
      <div className="pointer-events-none absolute -left-32 top-10 size-96 rounded-full bg-white/10 blur-3xl" />
      <div className="bg-secondary/30 pointer-events-none absolute -bottom-32 right-0 size-96 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-md">
              <Sparkles className="text-secondary size-4" />
              Powered by AI
            </div>

            <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              Build your perfect
              <br />
              Sri Lanka trip
            </h2>

            <p className="mt-5 max-w-md text-lg text-white/85">
              Tell us your dates, budget, and what you love. In under a minute
              you&apos;ll have a complete day-by-day itinerary with real places,
              costs, and local tips.
            </p>

            {/* Input pills */}
            <div className="mt-8 space-y-3">
              {INPUTS.map((input, i) => (
                <motion.div
                  key={input.label}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                  className="flex items-center gap-3 rounded-2xl bg-white/10 p-3.5 backdrop-blur-md"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                    {input.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-white/60">{input.label}</p>
                    <p className="truncate text-sm font-medium text-white">
                      {input.value}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <Link
              href={href}
              className="text-primary mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold shadow-xl transition-transform hover:scale-105"
            >
              <Wand2 className="size-5" />
              Generate my itinerary
            </Link>
          </motion.div>

          {/* Right: glass preview panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center gap-3 border-b border-white/15 pb-4">
                <span className="bg-secondary flex size-10 items-center justify-center rounded-xl text-white">
                  <Sparkles className="size-5" />
                </span>
                <div>
                  <p className="font-semibold text-white">
                    Your 7-day itinerary
                  </p>
                  <p className="text-xs text-white/60">
                    Generated in 48 seconds
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {OUTPUT.map((day, i) => (
                  <motion.div
                    key={day.day}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.4 + i * 0.12 }}
                    className="flex items-center gap-3 rounded-2xl bg-white/10 p-4"
                  >
                    <span className="bg-white/15 rounded-lg px-2.5 py-1 text-xs font-semibold text-white">
                      {day.day}
                    </span>
                    <p className="min-w-0 flex-1 truncate text-sm text-white">
                      {day.title}
                    </p>
                    <span className="text-secondary text-sm font-semibold">
                      {day.cost}
                    </span>
                  </motion.div>
                ))}

                <div className="flex items-center justify-center gap-1 pt-2 text-sm text-white/60">
                  + 4 more days
                  <ArrowRight className="size-3.5" />
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.8 }}
              className="absolute -bottom-5 -left-5 hidden rounded-2xl bg-white p-4 shadow-xl sm:block"
            >
              <p className="text-muted-foreground text-xs">Estimated cost</p>
              <p className="text-primary text-xl font-bold">$394</p>
              <p className="text-accent text-xs font-medium">
                $1,106 under budget
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}