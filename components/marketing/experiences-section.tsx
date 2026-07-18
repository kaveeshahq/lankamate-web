"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Clock, ArrowUpRight, Waves, Compass, Wallet } from "lucide-react";
import { EXPERIENCES } from "@/features/landing/data/experiences";
import { useAuthStore } from "@/store/auth-store";
import { SmartImage } from "./smart-image";

const tile = (i: number) => ({
  initial: { opacity: 0, scale: 0.94, y: 12 },
  whileInView: { opacity: 1, scale: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.45, delay: Math.min(i * 0.05, 0.45) },
});

export function ExperiencesSection() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const href = isAuthenticated ? "/trips/new" : "/register";

  const [whale, safari, train, surf, tea, cooking, hike, diving, turtles, balloon] =
    EXPERIENCES;

  return (
    <section id="experiences" className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-primary text-sm font-semibold uppercase tracking-wide">
            Unforgettable moments
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Popular experiences
          </h2>
        </div>
        <p className="text-muted-foreground max-w-sm">
          The things travellers rave about long after they fly home.
        </p>
      </div>

      <div className="grid auto-rows-[minmax(150px,auto)] grid-cols-2 gap-3 lg:grid-cols-6 lg:gap-4">
        {/* Safari: wide opener */}
        <motion.div {...tile(0)} className="col-span-2 lg:col-span-2">
          <BentoExpTile exp={safari} href={href} size="md" />
        </motion.div>

        {/* Hero cutout anchor */}
        <motion.div
          {...tile(1)}
          className="from-primary/15 to-accent/10 relative col-span-2 row-span-2 overflow-hidden rounded-3xl bg-gradient-to-br lg:col-span-2 lg:row-span-3"
        >
          <img
            src="/hero-experience.png"
            alt=""
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 mx-auto h-[85%] w-auto object-contain"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />

          <div className="absolute left-4 top-4 z-10 rounded-2xl bg-white/85 px-3 py-2 shadow-lg backdrop-blur">
            <p className="text-muted-foreground text-[10px] leading-none">
              Best surf season
            </p>
            <p className="text-primary text-sm font-bold">May – September</p>
          </div>

          <div className="absolute right-4 top-24 z-10 rounded-2xl bg-white/85 px-3 py-2 shadow-lg backdrop-blur">
            <p className="text-secondary text-lg font-bold leading-none">40+</p>
            <p className="text-muted-foreground text-[10px]">experiences</p>
          </div>

          <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-white via-white/80 to-transparent p-5 pt-12">
            <p className="text-xl font-bold leading-tight">
              Do more than sightsee
            </p>
            <Link
              href={href}
              className="text-primary mt-2 inline-flex items-center gap-1 text-sm font-semibold"
            >
              Browse experiences
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </motion.div>

        {/* Stat: cheapest iconic experience */}
        <motion.div
          {...tile(2)}
          className="bg-primary/8 col-span-1 flex flex-col justify-between rounded-3xl p-5 lg:col-span-1"
        >
          <span className="bg-primary/15 text-primary flex size-9 items-center justify-center rounded-xl">
            <Compass className="size-4" />
          </span>
          <div>
            <p className="text-primary text-4xl font-bold leading-none">$12</p>
            <p className="text-muted-foreground mt-1.5 text-sm leading-tight">
              the world&apos;s best train ride
            </p>
          </div>
        </motion.div>

        {/* Whale watching */}
        <motion.div {...tile(3)} className="col-span-1 lg:col-span-1">
          <BentoExpTile exp={whale} href={href} size="sm" />
        </motion.div>

        {/* Train: tall */}
        <motion.div {...tile(4)} className="col-span-1 row-span-2 lg:col-span-1">
          <BentoExpTile exp={train} href={href} size="sm" />
        </motion.div>

        {/* Dark stat panel */}
        <motion.div
          {...tile(5)}
          className="col-span-1 flex flex-col justify-between rounded-3xl bg-[#0B1F1D] p-5"
        >
          <span className="bg-secondary/20 text-secondary flex size-9 items-center justify-center rounded-xl">
            <Waves className="size-4" />
          </span>
          <div>
            <div className="flex items-center gap-1">
              <Star className="fill-secondary text-secondary size-4" />
              <p className="text-3xl font-bold leading-none text-white">4.8</p>
            </div>
            <p className="mt-1.5 text-sm leading-tight text-white/60">
              average traveller rating
            </p>
          </div>
        </motion.div>

        {/* Surf */}
        <motion.div {...tile(6)} className="col-span-1 lg:col-span-1">
          <BentoExpTile exp={surf} href={href} size="sm" />
        </motion.div>

        {/* Cooking: wide */}
        <motion.div {...tile(7)} className="col-span-2 lg:col-span-2">
          <BentoExpTile exp={cooking} href={href} size="md" />
        </motion.div>

        {/* Tea estate */}
        <motion.div {...tile(8)} className="col-span-1 lg:col-span-1">
          <BentoExpTile exp={tea} href={href} size="sm" />
        </motion.div>

        {/* Turtles */}
        <motion.div {...tile(9)} className="col-span-1 lg:col-span-1">
          <BentoExpTile exp={turtles} href={href} size="sm" />
        </motion.div>

        {/* Balloon: tall premium tile */}
        <motion.div {...tile(10)} className="col-span-1 row-span-2 lg:col-span-2">
          <BentoExpTile exp={balloon} href={href} size="md" />
        </motion.div>

        {/* Adam's Peak hike */}
        <motion.div {...tile(11)} className="col-span-1 lg:col-span-1">
          <BentoExpTile exp={hike} href={href} size="sm" />
        </motion.div>

        {/* Diving */}
        <motion.div {...tile(12)} className="col-span-1 lg:col-span-1">
          <BentoExpTile exp={diving} href={href} size="sm" />
        </motion.div>

        {/* Price range stat */}
        <motion.div
          {...tile(13)}
          className="bg-accent/10 col-span-2 flex items-center gap-5 rounded-3xl p-5 lg:col-span-2"
        >
          <span className="bg-accent/20 text-accent flex size-11 shrink-0 items-center justify-center rounded-xl">
            <Wallet className="size-5" />
          </span>
          <div>
            <p className="text-accent text-3xl font-bold leading-none">
              $10 – $210
            </p>
            <p className="text-muted-foreground mt-1.5 text-sm leading-tight">
              from street-level to once-in-a-lifetime
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function BentoExpTile({
  exp,
  href,
  size,
}: {
  exp: {
    id: string;
    name: string;
    blurb: string;
    duration: string;
    price: number;
    rating: number;
    reviews: number;
    image: string;
    tag?: string;
  };
  href: string;
  size: "sm" | "md";
}) {
  return (
    <Link
      href={href}
      className="group relative block h-full overflow-hidden rounded-3xl"
    >
      <SmartImage
        src={exp.image}
        alt={exp.name}
        label={exp.name}
        sizes="(max-width: 1024px) 50vw, 33vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

      {exp.tag && (
        <span className="bg-secondary absolute left-3 top-3 z-10 rounded-full px-2.5 py-1 text-[11px] font-semibold text-white">
          {exp.tag}
        </span>
      )}

      <div className="absolute inset-x-0 bottom-0 z-10 p-4">
        <div className="flex items-center gap-1 text-[11px] text-white/85">
          <Star className="fill-secondary text-secondary size-3" />
          <span className="font-semibold">{exp.rating}</span>
          <span className="text-white/55">
            ({exp.reviews.toLocaleString()})
          </span>
        </div>

        <h3
          className={`mt-1 font-bold leading-tight text-white ${
            size === "md" ? "text-xl" : "text-base"
          }`}
        >
          {exp.name}
        </h3>

        {size === "md" && (
          <p className="mt-1 line-clamp-1 text-sm text-white/70">{exp.blurb}</p>
        )}

        <div className="mt-2.5 flex items-center justify-between text-white/85">
          <span className="flex items-center gap-1 text-[11px]">
            <Clock className="size-3" />
            {exp.duration}
          </span>
          <span className="text-secondary text-sm font-bold">
            ${exp.price}
          </span>
        </div>
      </div>
    </Link>
  );
}