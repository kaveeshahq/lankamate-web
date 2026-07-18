"use client";

import { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { MapPin, Navigation, Star, Loader2 } from "lucide-react";
import {
  useAttractions,
  useNearbyAttractions,
} from "@/features/map/hooks/use-attractions";
import { TYPE_META, typeMeta } from "@/features/map/types/attraction.types";

// Leaflet touches `window`, so the map must render client-side only.
const AttractionMap = dynamic(
  () =>
    import("@/features/map/components/attraction-map").then(
      (m) => m.AttractionMap,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="bg-muted/50 flex h-full w-full items-center justify-center rounded-2xl">
        <Loader2 className="text-primary size-6 animate-spin" />
      </div>
    ),
  },
);

const FILTERS = [
  { value: "", label: "All places", emoji: "🗺️" },
  { value: "BEACH", ...TYPE_META.BEACH },
  { value: "TEMPLE", ...TYPE_META.TEMPLE },
  { value: "NATIONAL_PARK", ...TYPE_META.NATIONAL_PARK },
  { value: "WATERFALL", ...TYPE_META.WATERFALL },
  { value: "HIKE", ...TYPE_META.HIKE },
  { value: "VIEWPOINT", ...TYPE_META.VIEWPOINT },
  { value: "FORTRESS", ...TYPE_META.FORTRESS },
  { value: "SURF_SPOT", ...TYPE_META.SURF_SPOT },
  { value: "TEA_ESTATE", ...TYPE_META.TEA_ESTATE },
];

export default function MapPage() {
  const [filter, setFilter] = useState("");
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(
    null,
  );
  const [locating, setLocating] = useState(false);

  const all = useAttractions(filter || undefined);
  const nearby = useNearbyAttractions(coords?.lat ?? null, coords?.lng ?? null, 50);

  const attractions = useMemo(
    () => (coords ? (nearby.data ?? []) : (all.data ?? [])),
    [coords, nearby.data, all.data],
  );

  const isLoading = coords ? nearby.isLoading : all.isLoading;

  const findNearMe = () => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocating(false);
      },
      () => setLocating(false),
      { timeout: 10000 },
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="from-primary to-primary/80 relative overflow-hidden rounded-3xl bg-gradient-to-br p-8 text-white"
      >
        <div className="bg-accent/20 pointer-events-none absolute -right-16 -top-16 size-64 rounded-full blur-3xl" />
        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-white/80">
              <MapPin className="size-5" />
              <span className="text-sm font-medium">Explore the island</span>
            </div>
            <h1 className="mt-2 text-4xl font-bold tracking-tight">
              Interactive Map
            </h1>
            <p className="mt-1 text-white/85">
              {coords
                ? "Showing places within 50km of you"
                : "Every place worth visiting, on one map."}
            </p>
          </div>
          <button
            onClick={coords ? () => setCoords(null) : findNearMe}
            disabled={locating}
            className="text-primary inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold shadow-lg transition-transform hover:scale-105 disabled:opacity-70"
          >
            {locating ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Navigation className="size-4" />
            )}
            {coords ? "Show all places" : "What's near me?"}
          </button>
        </div>
      </motion.div>

      {/* Filters */}
      {!coords && (
        <div className="mt-6 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.value || "all"}
              onClick={() => setFilter(f.value)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                filter === f.value
                  ? "border-primary bg-primary text-white"
                  : "bg-card hover:border-primary/40"
              }`}
            >
              <span className="mr-1.5">{f.emoji}</span>
              {f.label}
            </button>
          ))}
        </div>
      )}

      {/* Map + list */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="h-[32rem] overflow-hidden rounded-2xl border lg:col-span-2">
          {isLoading ? (
            <div className="bg-muted/50 flex h-full items-center justify-center">
              <Loader2 className="text-primary size-6 animate-spin" />
            </div>
          ) : (
            <AttractionMap attractions={attractions} />
          )}
        </div>

        {/* Side list */}
        <div className="h-[32rem] space-y-3 overflow-y-auto pr-1">
          <p className="text-muted-foreground text-sm">
            {attractions.length} place{attractions.length === 1 ? "" : "s"}
          </p>
          {attractions.map((a, i) => {
            const meta = typeMeta(a.type);
            return (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(i * 0.03, 0.4) }}
                className="bg-card rounded-2xl border p-4"
              >
                <div className="flex items-start gap-3">
                  <span className="bg-primary/10 flex size-10 shrink-0 items-center justify-center rounded-xl text-lg">
                    {meta.emoji}
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold leading-tight">{a.name}</p>
                    <p className="text-muted-foreground text-xs">
                      {meta.label} · {a.region}
                    </p>
                    {a.description && (
                      <p className="text-muted-foreground mt-2 line-clamp-2 text-sm">
                        {a.description}
                      </p>
                    )}
                    <div className="text-muted-foreground mt-2 flex flex-wrap items-center gap-3 text-xs">
                      {a.rating != null && (
                        <span className="flex items-center gap-1">
                          <Star className="fill-secondary text-secondary size-3" />
                          {a.rating}
                        </span>
                      )}
                      {a.entryFee != null && (
                        <span>{a.entryFee > 0 ? `$${a.entryFee}` : "Free"}</span>
                      )}
                      {a.bestTime && <span>{a.bestTime}</span>}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}