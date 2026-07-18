"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sun, ArrowRight } from "lucide-react";
import { useAuthStore } from "@/store/auth-store";
import { SmartImage } from "./smart-image";

interface Season {
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  image: string;
  alt: string;
}

function currentSeason(): Season {
  const m = new Date().getMonth();

  if (m === 11 || m <= 2) {
    return {
      eyebrow: "In season now",
      title: "South coast sunshine & hill country mist",
      body: "December to March is peak season for Mirissa, Galle, and Ella — clear skies, calm seas, and perfect trekking weather.",
      cta: "Plan a south coast trip",
      image: "/seasonal/south-coast.jpg",
      alt: "Palm-fringed south coast beach at golden hour",
    };
  }
  if (m >= 3 && m <= 5) {
    return {
      eyebrow: "In season now",
      title: "Wildlife season is peaking",
      body: "February to July is prime time for leopards in Yala and elephants at Udawalawe. Fewer crowds, brilliant sightings.",
      cta: "Plan a safari trip",
      image: "/seasonal/wildlife.jpg",
      alt: "Elephants in a Sri Lankan national park",
    };
  }
  if (m >= 6 && m <= 8) {
    return {
      eyebrow: "In season now",
      title: "East coast surf & festival season",
      body: "July to September brings world-class waves to Arugam Bay and the spectacular Kandy Esala Perahera procession.",
      cta: "Plan an east coast trip",
      image: "/seasonal/surf.jpg",
      alt: "Surfer riding a wave at Arugam Bay",
    };
  }
  return {
    eyebrow: "In season now",
    title: "Cultural triangle, minus the crowds",
    body: "October and November are quiet months — ideal for Sigiriya, Anuradhapura, and Polonnaruwa without the peak-season queues.",
    cta: "Plan a culture trip",
    image: "/seasonal/culture.jpg",
    alt: "Ancient stupa in Sri Lanka's cultural triangle",
  };
}

export function SeasonalBanner() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const href = isAuthenticated ? "/trips/new" : "/register";
  const season = currentSeason();

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="group relative min-h-[26rem] overflow-hidden rounded-3xl"
      >
        <SmartImage
          src={season.image}
          alt={season.alt}
          label=""
          sizes="100vw"
        />

        <div className="from-secondary/95 via-secondary/70 absolute inset-0 bg-gradient-to-r to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        <div className="relative flex min-h-[26rem] items-center p-10 sm:p-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-sm font-medium text-white backdrop-blur">
              <Sun className="size-4" />
              {season.eyebrow}
            </div>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white drop-shadow-sm sm:text-4xl">
              {season.title}
            </h2>
            <p className="mt-4 text-lg text-white/90 drop-shadow-sm">
              {season.body}
            </p>
            <Link
              href={href}
              className="text-secondary mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold shadow-lg transition-transform hover:scale-105"
            >
              {season.cta}
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}