"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";
import { STORIES } from "@/features/landing/data/stories";
import { useAuthStore } from "@/store/auth-store";
import { SmartImage } from "./smart-image";

export function StoriesSection() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const href = isAuthenticated ? "/trips/new" : "/register";

  const featured = STORIES.find((s) => s.featured) ?? STORIES[0];
  const rest = STORIES.filter((s) => s.id !== featured.id).slice(0, 4);

  return (
    <section id="guides" className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-primary text-sm font-semibold uppercase tracking-wide">
            Travel stories
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Guides & inspiration
          </h2>
        </div>
        <Link
          href={href}
          className="text-primary hover:text-primary/80 inline-flex items-center gap-1 text-sm font-semibold"
        >
          All stories
          <ArrowRight className="size-4" />
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Featured story */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
        >
          <Link
            href={href}
            className="group relative block h-full min-h-[26rem] overflow-hidden rounded-3xl"
          >
            <SmartImage
              src={featured.image}
              alt={featured.title}
              label={featured.title}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 z-10 p-7">
              <span className="bg-secondary rounded-full px-3 py-1 text-xs font-semibold text-white">
                {featured.category}
              </span>
              <h3 className="mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl">
                {featured.title}
              </h3>
              <p className="mt-3 line-clamp-2 text-white/80">
                {featured.excerpt}
              </p>
              <div className="mt-4 flex items-center gap-3 text-sm text-white/70">
                <span>{featured.author}</span>
                <span className="flex items-center gap-1">
                  <Clock className="size-3.5" />
                  {featured.readTime}
                </span>
              </div>
            </div>
          </Link>
        </motion.article>

        {/* Supporting stories */}
        <div className="grid gap-4 sm:grid-cols-2">
          {rest.map((story, i) => (
            <motion.article
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <Link
                href={href}
                className="group bg-card block h-full overflow-hidden rounded-2xl border transition-all hover:shadow-lg"
              >
                <div className="relative h-32 overflow-hidden">
                  <SmartImage
                    src={story.image}
                    alt={story.title}
                    label={story.category}
                    sizes="(max-width: 640px) 100vw, 25vw"
                  />
                </div>
                <div className="p-4">
                  <span className="text-primary text-xs font-semibold uppercase tracking-wide">
                    {story.category}
                  </span>
                  <h4 className="group-hover:text-primary mt-1.5 line-clamp-2 font-bold leading-tight transition-colors">
                    {story.title}
                  </h4>
                  <div className="text-muted-foreground mt-3 flex items-center gap-1 text-xs">
                    <Clock className="size-3" />
                    {story.readTime}
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}