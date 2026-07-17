"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, Heart, Calendar, ArrowRight } from "lucide-react";
import type { Destination } from "@/features/landing/data/destinations";
import { useAuthStore } from "@/store/auth-store";
import { SmartImage } from "./smart-image";

export function DestinationCard({ dest }: { dest: Destination }) {
  const [fav, setFav] = useState(false);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const href = isAuthenticated ? "/trips/new" : "/register";

  return (
    <div className="group w-80 shrink-0 overflow-hidden rounded-3xl border bg-card shadow-sm transition-all hover:shadow-xl">
      <div className="relative h-52 overflow-hidden">
        <SmartImage src={dest.image} alt={dest.name} label={dest.name} sizes="320px" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        <button
          onClick={() => setFav((v) => !v)}
          aria-label="Save destination"
          className="absolute right-3 top-3 z-10 flex size-9 items-center justify-center rounded-full bg-white/90 backdrop-blur transition-transform hover:scale-110"
        >
          <Heart
            className={`size-4 transition-colors ${
              fav ? "fill-red-500 text-red-500" : "text-foreground"
            }`}
          />
        </button>

        <div className="absolute bottom-3 left-3 z-10 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold backdrop-blur">
          <Star className="size-3 fill-secondary text-secondary" />
          {dest.rating}
          <span className="text-muted-foreground font-normal">
            ({dest.reviews.toLocaleString()})
          </span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-bold tracking-tight">{dest.name}</h3>
            <p className="text-muted-foreground text-sm">{dest.region}</p>
          </div>
          <div className="text-right">
            <p className="text-muted-foreground text-xs">from</p>
            <p className="text-primary font-bold">${dest.priceFrom}</p>
          </div>
        </div>

        <p className="text-muted-foreground mt-3 line-clamp-2 text-sm">
          {dest.blurb}
        </p>

        <div className="text-muted-foreground mt-4 flex items-center gap-1.5 text-xs">
          <Calendar className="size-3.5" />
          Best time: {dest.bestTime}
        </div>

        <Link
          href={href}
          className="text-primary hover:text-primary/80 mt-4 inline-flex items-center gap-1 text-sm font-semibold"
        >
          Explore
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}