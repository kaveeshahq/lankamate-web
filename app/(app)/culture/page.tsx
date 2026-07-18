"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ChevronDown } from "lucide-react";
import { CULTURE_SECTIONS } from "@/features/culture/data/culture";

export default function CulturePage() {
  const [openKey, setOpenKey] = useState<string>(CULTURE_SECTIONS[0].key);

  return (
    <div className="mx-auto max-w-4xl px-6 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="from-secondary to-secondary/80 relative overflow-hidden rounded-3xl bg-gradient-to-br p-8 text-white"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-white/10 blur-3xl" />
        <div className="flex items-center gap-2 text-white/80">
          <Heart className="size-5" />
          <span className="text-sm font-medium">Travel with respect</span>
        </div>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">Cultural Tips</h1>
        <p className="mt-2 max-w-lg text-white/85">
          A little local knowledge goes a long way. Here&apos;s how to travel
          thoughtfully in Sri Lanka — and be welcomed everywhere you go.
        </p>
      </motion.div>

      {/* Sections */}
      <div className="mt-8 space-y-3">
        {CULTURE_SECTIONS.map((section, i) => {
          const open = openKey === section.key;
          return (
            <motion.div
              key={section.key}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.06 }}
              className="bg-card overflow-hidden rounded-2xl border"
            >
              <button
                onClick={() => setOpenKey(open ? "" : section.key)}
                className="hover:bg-muted/40 flex w-full items-center gap-4 p-5 text-left transition-colors"
              >
                <span className="text-2xl">{section.emoji}</span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{section.title}</p>
                  <p className="text-muted-foreground truncate text-sm">
                    {section.intro}
                  </p>
                </div>
                <ChevronDown
                  className={`text-muted-foreground size-5 shrink-0 transition-transform ${
                    open ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="space-y-4 border-t px-5 py-5">
                      {section.tips.map((tip) => (
                        <div key={tip.title}>
                          <p className="text-primary font-medium">
                            {tip.title}
                          </p>
                          <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                            {tip.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      <p className="text-muted-foreground/70 mt-8 text-center text-xs">
        Customs vary by region and community — when in doubt, follow the lead of
        the people around you.
      </p>
    </div>
  );
}