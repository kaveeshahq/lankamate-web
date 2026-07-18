"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Star, MapPin, Sparkles, TrendingUp } from "lucide-react";
import { CATEGORIES } from "@/features/landing/data/categories";
import { useAuthStore } from "@/store/auth-store";
import { SmartImage } from "./smart-image";

/** Shared entrance animation so the whole grid assembles as one composition. */
const tile = (i: number) => ({
  initial: { opacity: 0, scale: 0.94, y: 12 },
  whileInView: { opacity: 1, scale: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.45, delay: Math.min(i * 0.05, 0.45) },
});

export function CategoryTiles() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const href = isAuthenticated ? "/trips/new" : "/register";

  // Categories placed into specific slots so the composition stays deliberate.
  const [beaches, hills, wildlife, culture, waterfalls, adventure, food, hidden] =
    CATEGORIES;

  return (
    <section id="explore" className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-primary text-sm font-semibold uppercase tracking-wide">
            Explore by category
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            What will you discover?
          </h2>
        </div>
        <p className="text-muted-foreground max-w-sm">
          From surf breaks to sacred cities - pick a mood and let LankaMate do
          the rest.
        </p>
      </div>

      <div className="grid auto-rows-[minmax(150px,auto)] grid-cols-2 gap-3 lg:grid-cols-6 lg:gap-4">
        {/* ── Stat panel: destinations ─────────────────────────── */}
        <motion.div
          {...tile(0)}
          className="bg-primary/8 col-span-1 flex flex-col justify-between rounded-3xl p-5 lg:col-span-1"
        >
          <span className="bg-primary/15 text-primary flex size-9 items-center justify-center rounded-xl">
            <MapPin className="size-4" />
          </span>
          <div>
            <p className="text-primary text-4xl font-bold leading-none">18</p>
            <p className="text-muted-foreground mt-1.5 text-sm leading-tight">
              destinations mapped
            </p>
          </div>
        </motion.div>

        {/* ── Beaches: wide image tile ─────────────────────────── */}
        <motion.div {...tile(1)} className="col-span-1 lg:col-span-2">
          <BentoImageTile cat={beaches} href={href} size="md" />
        </motion.div>

        {/* ── Hero cutout: the anchor ──────────────────────────── */}
        <motion.div
          {...tile(2)}
          className="from-secondary/20 to-primary/10 relative col-span-2 row-span-2 overflow-hidden rounded-3xl bg-gradient-to-br lg:col-span-2 lg:row-span-3"
        >
          {/* Traveller cutout — drop a transparent PNG at
              /public/hero-traveller.png and it appears here. */}
          <img
            src="/hero-traveller.png"
            alt=""
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 mx-auto h-[85%] w-auto object-contain"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />

          {/* Floating chips, echoing the app's real features */}
          <div className="absolute left-4 top-4 z-10 rounded-2xl bg-white/85 px-3 py-2 shadow-lg backdrop-blur">
            <p className="text-muted-foreground text-[10px] leading-none">
              AI itinerary
            </p>
            <p className="text-primary text-sm font-bold">7 days planned</p>
          </div>

          <div className="absolute bottom-20 right-4 z-10 rounded-2xl bg-white/85 px-3 py-2 shadow-lg backdrop-blur">
            <div className="flex items-center gap-1">
              <Star className="fill-secondary text-secondary size-3" />
              <span className="text-sm font-bold">4.9</span>
            </div>
            <p className="text-muted-foreground text-[10px]">2,400 travellers</p>
          </div>

          <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-white via-white/80 to-transparent p-5 pt-12">
            <p className="text-xl font-bold leading-tight">
              Your journey, planned in minutes
            </p>
            <Link
              href={href}
              className="text-primary mt-2 inline-flex items-center gap-1 text-sm font-semibold"
            >
              Start exploring
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </motion.div>

        {/* ── Wildlife: tall tile ──────────────────────────────── */}
        <motion.div {...tile(3)} className="col-span-1 row-span-2 lg:col-span-1">
          <BentoImageTile cat={wildlife} href={href} size="sm" />
        </motion.div>

        {/* ── Hill country ─────────────────────────────────────── */}
        <motion.div {...tile(4)} className="col-span-1 lg:col-span-1">
          <BentoImageTile cat={hills} href={href} size="sm" />
        </motion.div>

        {/* ── Dark CTA panel ───────────────────────────────────── */}
        <motion.div
          {...tile(5)}
          className="col-span-1 flex flex-col justify-between rounded-3xl bg-[#0B1F1D] p-5 lg:col-span-2"
        >
          <span className="bg-secondary/20 text-secondary flex size-9 items-center justify-center rounded-xl">
            <Sparkles className="size-4" />
          </span>
          <div>
            <p className="text-lg font-bold leading-tight text-white">
              Ask your AI guide anything
            </p>
            <p className="mt-1 text-sm text-white/60">
              Local answers, day or night.
            </p>
          </div>
        </motion.div>

        {/* ── Culture ──────────────────────────────────────────── */}
        <motion.div {...tile(6)} className="col-span-1 lg:col-span-1">
          <BentoImageTile cat={culture} href={href} size="sm" />
        </motion.div>

        {/* ── Waterfalls: wide ─────────────────────────────────── */}
        <motion.div {...tile(7)} className="col-span-1 lg:col-span-2">
          <BentoImageTile cat={waterfalls} href={href} size="md" />
        </motion.div>

        {/* ── Stat panel: trips ────────────────────────────────── */}
        <motion.div
          {...tile(8)}
          className="bg-secondary/10 col-span-1 flex flex-col justify-between rounded-3xl p-5 lg:col-span-1"
        >
          <span className="bg-secondary/20 text-secondary flex size-9 items-center justify-center rounded-xl">
            <TrendingUp className="size-4" />
          </span>
          <div>
            <p className="text-secondary text-4xl font-bold leading-none">60s</p>
            <p className="text-muted-foreground mt-1.5 text-sm leading-tight">
              to a full itinerary
            </p>
          </div>
        </motion.div>

        {/* ── Adventure ────────────────────────────────────────── */}
        <motion.div {...tile(9)} className="col-span-1 lg:col-span-1">
          <BentoImageTile cat={adventure} href={href} size="sm" />
        </motion.div>

        {/* ── Food ─────────────────────────────────────────────── */}
        <motion.div {...tile(10)} className="col-span-1 lg:col-span-1">
          <BentoImageTile cat={food} href={href} size="sm" />
        </motion.div>

        {/* ── Hidden gems: wide finish ─────────────────────────── */}
        <motion.div {...tile(11)} className="col-span-2 lg:col-span-2">
          <BentoImageTile cat={hidden} href={href} size="md" />
        </motion.div>
      </div>
    </section>
  );
}

/** An image tile inside the bento. Text scales with the tile's footprint. */
function BentoImageTile({
  cat,
  href,
  size,
}: {
  cat: { key: string; name: string; blurb: string; image: string };
  href: string;
  size: "sm" | "md";
}) {
  return (
    <Link
      href={href}
      className="group relative block h-full overflow-hidden rounded-3xl"
    >
      <SmartImage
        src={cat.image}
        alt={cat.name}
        label={cat.name}
        sizes="(max-width: 1024px) 50vw, 33vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 z-10 p-4">
        <h3
          className={`font-bold text-white ${
            size === "md" ? "text-xl" : "text-base"
          }`}
        >
          {cat.name}
        </h3>
        {size === "md" && (
          <p className="mt-0.5 text-sm text-white/75">{cat.blurb}</p>
        )}
      </div>

      <span className="absolute right-3 top-3 z-10 flex size-8 translate-y-1 items-center justify-center rounded-full bg-white/25 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <ArrowUpRight className="size-3.5" />
      </span>
    </Link>
  );
}