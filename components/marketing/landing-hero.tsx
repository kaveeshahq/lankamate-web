"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, MapPin, Calendar, Star, Cloud, Sparkles } from "lucide-react";
import { HERO_IMAGE } from "@/features/landing/contants/hero-image";

export function LandingHero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <Image
        src={HERO_IMAGE}
        alt="Sigiriya rock fortress rising over the Sri Lankan jungle at sunrise"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-24">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-md"
          >
            <Sparkles className="size-4 text-secondary" />
            AI-powered travel planning
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Discover the
            <br />
            real <span className="text-secondary">Sri Lanka</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 max-w-lg text-lg text-white/85 sm:text-xl"
          >
            From golden beaches to misty tea country — your intelligent local
            guide crafts every day of the journey, just for you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 rounded-2xl bg-white/95 p-2 shadow-2xl backdrop-blur-md sm:flex sm:items-center"
          >
            <div className="flex flex-1 items-center gap-2 px-3 py-2">
              <MapPin className="text-primary size-5 shrink-0" />
              <input
                placeholder="Where to? Try 'Ella' or 'Galle'"
                className="text-foreground placeholder:text-muted-foreground w-full bg-transparent text-sm outline-none"
              />
            </div>
            <div className="border-border/60 flex items-center gap-2 border-t px-3 py-2 sm:border-l sm:border-t-0">
              <Calendar className="text-primary size-5 shrink-0" />
              <input
                placeholder="When?"
                className="text-foreground placeholder:text-muted-foreground w-full bg-transparent text-sm outline-none sm:w-28"
              />
            </div>
            <Link
              href="/register"
              className="bg-primary hover:bg-primary/90 mt-2 flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-colors sm:mt-0"
            >
              <Search className="size-4" />
              Explore
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-6 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/register"
              className="bg-secondary hover:bg-secondary/90 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-xl"
            >
              Plan my trip with AI
            </Link>
            <span className="text-sm text-white/80">
              Free · No credit card needed
            </span>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="absolute right-8 top-32 z-10 hidden xl:block"
      >
        <div className="flex items-center gap-3 rounded-2xl bg-white/90 p-4 shadow-xl backdrop-blur-md">
          <span className="bg-secondary/15 text-secondary flex size-11 items-center justify-center rounded-xl">
            <Cloud className="size-5" />
          </span>
          <div>
            <p className="text-muted-foreground text-xs">Colombo now</p>
            <p className="text-foreground font-semibold">29°C · Sunny</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.75 }}
        className="absolute bottom-28 right-16 z-10 hidden xl:block"
      >
        <div className="flex items-center gap-3 rounded-2xl bg-white/90 p-4 shadow-xl backdrop-blur-md">
          <span className="bg-accent/15 text-accent flex size-11 items-center justify-center rounded-xl">
            <Star className="size-5 fill-current" />
          </span>
          <div>
            <p className="text-foreground font-semibold">4.9 · Ella Rock</p>
            <p className="text-muted-foreground text-xs">2,400+ travellers</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/50 p-1.5"
        >
          <div className="h-2 w-1 rounded-full bg-white/70" />
        </motion.div>
      </motion.div>
    </section>
  );
}