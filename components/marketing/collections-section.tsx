"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { COLLECTIONS } from "@/features/landing/data/experiences";
import { useAuthStore } from "@/store/auth-store";
import { SmartImage } from "./smart-image";

export function CollectionsSection() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const href = isAuthenticated ? "/trips/new" : "/register";

  return (
    <section className="bg-muted/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12">
          <p className="text-primary text-sm font-semibold uppercase tracking-wide">
            Curated for you
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Travel collections
          </h2>
          <p className="text-muted-foreground mt-3 max-w-lg">
            Hand-picked themes to spark your next journey — however you like to
            travel.
          </p>
        </div>

        <div className="grid auto-rows-[220px] grid-cols-2 gap-4 lg:grid-cols-4">
          {COLLECTIONS.map((col, i) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className={
                col.span === "wide"
                  ? "col-span-2"
                  : col.span === "tall"
                    ? "row-span-2"
                    : ""
              }
            >
              <Link
                href={href}
                className="group relative block h-full overflow-hidden rounded-2xl"
              >
                <SmartImage
                  src={col.image}
                  alt={col.title}
                  label={col.title}
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                  <p className="text-xs font-medium text-white/70">
                    {col.count} places
                  </p>
                  <h3 className="mt-1 text-xl font-bold leading-tight text-white">
                    {col.title}
                  </h3>
                  <p className="text-sm text-white/80">{col.subtitle}</p>
                </div>

                <span className="absolute right-4 top-4 z-10 flex size-9 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}