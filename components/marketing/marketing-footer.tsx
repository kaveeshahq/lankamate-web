"use client";

import Link from "next/link";
import { useState } from "react";
import {
  MapPin,
  Mail,
  Phone,
  Globe,
  ArrowRight,
} from "lucide-react";
import { FaInstagram, FaFacebook, FaXTwitter, FaYoutube,  } from "react-icons/fa6"
import { useAuthStore } from "@/store/auth-store";

const COLUMNS = [
  {
    title: "Destinations",
    links: [
      "Sigiriya",
      "Ella & hill country",
      "Galle Fort",
      "Yala National Park",
      "Kandy",
      "Mirissa",
    ],
  },
  {
    title: "Experiences",
    links: [
      "Whale watching",
      "Safari tours",
      "Surfing",
      "Train journeys",
      "Tea estates",
      "Cooking classes",
    ],
  },
  {
    title: "Travel resources",
    links: [
      "Trip planner",
      "Cultural tips",
      "Emergency hub",
      "Travel guides",
      "Best time to visit",
      "Budget planning",
    ],
  },
  {
    title: "Company",
    links: ["About LankaMate", "How it works", "Contact", "Privacy", "Terms"],
  },
];

const SOCIALS = [
  { icon: <FaInstagram />, label: "Instagram" },
  { icon: <FaFacebook />, label: "Facebook" },
  { icon: <FaXTwitter />, label: "Twitter" },
  { icon: <FaYoutube />, label: "YouTube" },
];

export function MarketingFooter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const ctaHref = isAuthenticated ? "/trips/new" : "/register";

  const subscribe = () => {
    if (!email.trim()) return;
    setSent(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#0B1F1D] text-white/80">
      {/* App promo banner */}
      <div className="mx-auto max-w-7xl px-6 pt-16">
        <div className="from-primary to-accent relative overflow-hidden rounded-3xl bg-gradient-to-r p-8 sm:p-10">
          <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-white/10 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                Take LankaMate with you
              </h3>
              <p className="mt-2 max-w-md text-white/85">
                Save destinations, build itineraries, and get instant local
                answers — wherever the road takes you.
              </p>
            </div>
            <Link
              href={ctaHref}
              className="text-primary inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold shadow-lg transition-transform hover:scale-105"
            >
              Start planning free
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-6">
          {/* Brand + newsletter */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <span className="bg-primary flex size-9 items-center justify-center rounded-xl text-white">
                <MapPin className="size-5" />
              </span>
              <span className="text-xl font-bold text-white">LankaMate</span>
            </div>

            <p className="mt-4 max-w-xs text-sm">
              Your intelligent travel companion for Sri Lanka — planning,
              guidance, and local知 knowledge in one place.
            </p>

            <div className="mt-6">
              <p className="text-sm font-semibold text-white">
                Travel inspiration, monthly
              </p>
              <div className="mt-3 flex gap-2">
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && subscribe()}
                  placeholder="your@email.com"
                  className="min-w-0 flex-1 rounded-full bg-white/10 px-4 py-2.5 text-sm text-white outline-none placeholder:text-white/40"
                />
                <button
                  onClick={subscribe}
                  className="bg-primary hover:bg-primary/90 shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-colors"
                >
                  Join
                </button>
              </div>
              {sent && (
                <p className="text-accent mt-2 text-xs">
                  Thanks — you&apos;re on the list.
                </p>
              )}
            </div>

            <div className="mt-6 flex gap-2">
              {SOCIALS.map((s) => (
                <button
                  key={s.label}
                  aria-label={s.label}
                  className="hover:bg-primary flex size-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors"
                >
                  {s.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-semibold text-white">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link
                      href={ctaHref}
                      className="hover:text-primary text-sm transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact strip */}
        <div className="mt-12 flex flex-wrap gap-6 border-t border-white/10 pt-8 text-sm">
          <span className="flex items-center gap-2">
            <Mail className="size-4" />
            hello@lankamate.lk
          </span>
          <span className="flex items-center gap-2">
            <Phone className="size-4" />
            Tourism hotline: 1912
          </span>
          <span className="flex items-center gap-2">
            <MapPin className="size-4" />
            Colombo, Sri Lanka
          </span>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm sm:flex-row">
          <p>© {new Date().getFullYear()} LankaMate. Made with care in Sri Lanka.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Globe className="size-4" />
              English
            </span>
            <span>USD ($)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}