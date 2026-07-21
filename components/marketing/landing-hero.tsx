"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  MapPin,
  Calendar,
  Star,
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  SunMedium,
  Sparkles,
} from "lucide-react";import { HERO_SLIDES } from "@/features/landing/contants/hero-image";

const INTERVAL = 6000;
const COLOMBO_LATITUDE = 6.9271;
const COLOMBO_LONGITUDE = 79.8612;
const WEATHER_REFRESH_MS = 10 * 60 * 1000;

type WeatherState = {
  temperature: number;
  description: string;
  icon: typeof Cloud;
};

function getWeatherDetails(
  code: number,
): Pick<WeatherState, "description" | "icon"> {
  if (code === 0) {
    return { description: "Clear", icon: SunMedium };
  }

  if (code === 1 || code === 2) {
    return { description: "Mostly clear", icon: CloudSun };
  }

  if (code === 3) {
    return { description: "Overcast", icon: Cloud };
  }

  if (code === 45 || code === 48) {
    return { description: "Foggy", icon: CloudFog };
  }

  if ([51, 53, 55, 56, 57].includes(code)) {
    return { description: "Drizzle", icon: CloudDrizzle };
  }

  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return { description: "Rainy", icon: CloudRain };
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return { description: "Snowy", icon: CloudSnow };
  }

  if ([95, 96, 99].includes(code)) {
    return { description: "Stormy", icon: CloudLightning };
  }

  return { description: "Mild", icon: Cloud };
}

export function LandingHero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((i: number) => {
    setIndex((i + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(index + 1), INTERVAL);
    return () => clearInterval(t);
  }, [index, paused, go]);

  const slide = HERO_SLIDES[index];

    const [weather, setWeather] = useState<WeatherState | null>(null);

  useEffect(() => {
    let active = true;

    const loadWeather = async () => {
      try {
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${COLOMBO_LATITUDE}&longitude=${COLOMBO_LONGITUDE}&current=temperature_2m,weather_code&timezone=Asia%2FColombo`,
        );

        if (!response.ok) {
          throw new Error("Weather request failed");
        }

        const data: {
          current?: { temperature_2m?: number; weather_code?: number };
        } = await response.json();

        if (!active || !data.current) {
          return;
        }

        const details = getWeatherDetails(data.current.weather_code ?? 0);

        setWeather({
          temperature: Math.round(data.current.temperature_2m ?? 0),
          description: details.description,
          icon: details.icon,
        });
      } catch {
        if (!active) {
          return;
        }

        setWeather({
          temperature: 29,
          description: "Sunny",
          icon: SunMedium,
        });
      }
    };

    void loadWeather();
    const intervalId = window.setInterval(loadWeather, WEATHER_REFRESH_MS);

    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, []);

  const WeatherIcon = weather?.icon ?? Cloud;

  return (
    <section
      className="relative flex min-h-screen items-center overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Crossfading background */}
      <AnimatePresence mode="sync">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1 }, scale: { duration: 7, ease: "linear" } }}
          className="absolute inset-0"
        >
          <Image
            src={slide.image}
            alt={slide.alt}
            fill
            priority={index === 0}
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-24">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-md">
                <Sparkles className="text-secondary size-4" />
                {slide.eyebrow}
              </div>

              <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
                {slide.headline}
                <br />
                <span className="text-secondary">{slide.highlight}</span>
              </h1>

              <p className="mt-6 max-w-lg text-lg text-white/85 sm:text-xl">
                {slide.body}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Search bar — stays put across slides */}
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
          
          </motion.div>

          {/* Slide indicators */}
          <div className="mt-10 flex items-center gap-2">
            {HERO_SLIDES.map((s, i) => (
              <button
                key={s.id}
                onClick={() => go(i)}
                aria-label={`Show slide ${i + 1}`}
                className="group py-2"
              >
                <span
                  className={`block h-1 rounded-full transition-all duration-500 ${
                    i === index
                      ? "bg-secondary w-10"
                      : "w-5 bg-white/40 group-hover:bg-white/70"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Floating cards */}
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
            <p className="text-foreground font-semibold">
              {weather
                ? `${weather.temperature}°C · ${weather.description}`
                : "Loading weather..."}
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.75 }}
        className="absolute bottom-28 right-16 z-10 hidden xl:block"
      >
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