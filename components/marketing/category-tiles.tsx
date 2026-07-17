"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/features/landing/data/categories";
import { useAuthStore } from "@/store/auth-store";
import { SmartImage } from "./smart-image";

export function CategoryTiles() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const href = isAuthenticated ? "/trips/new" : "/register";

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
          From surf breaks to sacred cities — pick a mood and let LankaMate do
          the rest.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {CATEGORIES.map((cat, i) => (
          <motion.div
            key={cat.key}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: (i % 4) * 0.08 }}
          >
            <Link
              href={href}
              className="group relative block aspect-[4/5] overflow-hidden rounded-2xl"
            >
              <SmartImage
                src={cat.image}
                alt={cat.name}
                label={cat.name}
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 z-10 p-4">
                <h3 className="text-lg font-bold text-white">{cat.name}</h3>
                <p className="text-sm text-white/80">{cat.blurb}</p>
              </div>

              <span className="absolute right-3 top-3 z-10 flex size-9 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                <ArrowUpRight className="size-4" />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}