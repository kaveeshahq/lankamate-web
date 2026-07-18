"use client";

import { motion } from "framer-motion";
import { Phone, ShieldAlert, Info } from "lucide-react";
import {
  EMERGENCY_GROUPS,
  EMERGENCY_TIPS,
} from "@/features/emergency/data/emergency";

export default function EmergencyPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-600 to-red-500 p-8 text-white"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-white/10 blur-3xl" />
        <div className="flex items-center gap-2 text-white/80">
          <ShieldAlert className="size-5" />
          <span className="text-sm font-medium">Safety first</span>
        </div>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">Emergency Hub</h1>
        <p className="mt-2 max-w-lg text-white/85">
          Important numbers and safety information for your trip. Police, fire,
          and Suwa Seriya ambulance services are free of charge.
        </p>
      </motion.div>

      <div className="mt-10 space-y-10">
        {EMERGENCY_GROUPS.map((group, gi) => (
          <div key={group.title}>
            <h2 className="mb-4 text-xl font-bold tracking-tight">
              {group.title}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {group.contacts.map((c, i) => (
                <motion.a
                  key={c.number}
                  href={`tel:${c.number.replace(/\s/g, "")}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: gi * 0.05 + i * 0.04 }}
                  className={`group flex items-center gap-4 rounded-2xl border p-4 transition-all hover:shadow-md ${
                    c.priority
                      ? "border-red-200 bg-red-50/50"
                      : "bg-card hover:border-primary/40"
                  }`}
                >
                  <span
                    className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${
                      c.priority
                        ? "bg-red-500 text-white"
                        : "bg-primary/10 text-primary"
                    }`}
                  >
                    <Phone className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold leading-tight">{c.name}</p>
                    <p className="text-muted-foreground truncate text-sm">
                      {c.description}
                    </p>
                  </div>
                  <span
                    className={`ml-auto shrink-0 text-lg font-bold ${
                      c.priority ? "text-red-600" : "text-primary"
                    }`}
                  >
                    {c.number}
                  </span>
                </motion.a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-card mt-10 rounded-2xl border p-6">
        <div className="mb-4 flex items-center gap-2">
          <Info className="text-primary size-5" />
          <h2 className="font-bold">Good to know</h2>
        </div>
        <ul className="space-y-2.5">
          {EMERGENCY_TIPS.map((tip) => (
            <li key={tip} className="text-muted-foreground flex gap-2 text-sm">
              <span className="bg-primary mt-2 size-1.5 shrink-0 rounded-full" />
              {tip}
            </li>
          ))}
        </ul>
      </div>

      <p className="text-muted-foreground/70 mt-6 text-center text-xs">
        Numbers verified against Sri Lanka Police and Sri Lanka Tourism sources.
        Availability can change — verify with local authorities where possible.
      </p>
    </div>
  );
}