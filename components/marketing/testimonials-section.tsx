"use client";

import { motion } from "framer-motion";
import { Star, Quote, MapPin } from "lucide-react";
import {
  TESTIMONIALS,
  TRAVELLER_PHOTOS,
} from "@/features/landing/data/stories";
import { SmartImage } from "./smart-image";

export function TestimonialsSection() {
  return (
    <section className="bg-muted/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <p className="text-primary text-sm font-semibold uppercase tracking-wide">
            Loved by travellers
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Stories from the road
          </h2>
          <div className="mt-4 flex items-center justify-center gap-2">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="fill-secondary text-secondary size-5"
                />
              ))}
            </div>
            <span className="text-muted-foreground text-sm">
              4.9 average from travellers worldwide
            </span>
          </div>
        </div>

        {/* Testimonial cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-card relative rounded-2xl border p-6"
            >
              <Quote className="text-primary/15 absolute right-4 top-4 size-8" />

              <div className="flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star
                    key={s}
                    className="fill-secondary text-secondary size-4"
                  />
                ))}
              </div>

              <p className="text-foreground/80 mt-4 text-sm leading-relaxed">
                {t.quote}
              </p>

              <div className="mt-6 flex items-center gap-3 border-t pt-4">
                <span className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-bold">
                  {t.name.charAt(0)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{t.name}</p>
                  <p className="text-muted-foreground truncate text-xs">
                    {t.country}
                  </p>
                </div>
              </div>

              <div className="text-muted-foreground mt-3 flex items-center gap-1 text-xs">
                <MapPin className="size-3" />
                {t.visited}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Traveller photo grid */}
        {/* <div className="mt-20">
          <div className="mb-8 text-center">
            <h3 className="text-2xl font-bold tracking-tight">
              #LankaMate moments
            </h3>
            <p className="text-muted-foreground mt-2">
              Real journeys, shared by our travellers.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {TRAVELLER_PHOTOS.map((photo, i) => (
              <motion.div
                key={photo.src}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.35, delay: (i % 4) * 0.06 }}
                className="group relative aspect-square overflow-hidden rounded-2xl"
              >
                <SmartImage
                  src={photo.src}
                  alt={photo.alt}
                  label={photo.alt}
                  sizes="(max-width: 640px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
              </motion.div>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
}