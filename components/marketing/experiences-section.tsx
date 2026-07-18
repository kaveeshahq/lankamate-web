"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Clock } from "lucide-react";
import { EXPERIENCES } from "@/features/landing/data/experiences";
import { useAuthStore } from "@/store/auth-store";
import { SmartImage } from "./smart-image";

export function ExperiencesSection() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const href = isAuthenticated ? "/trips/new" : "/register";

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

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {EXPERIENCES.map((exp, i) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: (i % 4) * 0.08 }}
          >
            <Link
              href={href}
              className="group bg-card block overflow-hidden rounded-2xl border shadow-sm transition-all hover:shadow-lg"
            >
              <div className="relative h-44 overflow-hidden">
                <SmartImage
                  src={exp.image}
                  alt={exp.name}
                  label={exp.name}
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                {exp.tag && (
                  <span className="bg-secondary absolute left-3 top-3 z-10 rounded-full px-2.5 py-1 text-xs font-semibold text-white">
                    {exp.tag}
                  </span>
                )}
              </div>

              <div className="p-4">
                <div className="flex items-center gap-1 text-xs">
                  <Star className="fill-secondary text-secondary size-3.5" />
                  <span className="font-semibold">{exp.rating}</span>
                  <span className="text-muted-foreground">
                    ({exp.reviews.toLocaleString()})
                  </span>
                </div>

                <h3 className="group-hover:text-primary mt-2 font-bold leading-tight transition-colors">
                  {exp.name}
                </h3>
                <p className="text-muted-foreground mt-1.5 line-clamp-2 text-sm">
                  {exp.blurb}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-muted-foreground flex items-center gap-1 text-xs">
                    <Clock className="size-3.5" />
                    {exp.duration}
                  </span>
                  <span className="text-primary font-bold">
                    from ${exp.price}
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}