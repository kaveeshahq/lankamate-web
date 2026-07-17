"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DESTINATIONS } from "@/features/landing/data/destinations";
import { DestinationCard } from "./destination-card";

export function TrendingDestinations() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    scrollRef.current?.scrollBy({
      left: dir === "left" ? -360 : 360,
      behavior: "smooth",
    });
  };

  return (
    <section id="destinations" className="bg-muted/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex items-end justify-between gap-4">
          <div>
            <p className="text-primary text-sm font-semibold uppercase tracking-wide">
              Trending now
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Where travellers are going
            </h2>
          </div>
          <div className="hidden gap-2 sm:flex">
            <button
              onClick={() => scroll("left")}
              aria-label="Scroll left"
              className="hover:bg-primary hover:text-white hover:border-primary flex size-11 items-center justify-center rounded-full border bg-card transition-colors"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Scroll right"
              className="hover:bg-primary hover:text-white hover:border-primary flex size-11 items-center justify-center rounded-full border bg-card transition-colors"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto px-6 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]"
      >
        {DESTINATIONS.map((dest) => (
          <DestinationCard key={dest.id} dest={dest} />
        ))}
      </div>
    </section>
  );
}