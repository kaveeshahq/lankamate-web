"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useAuthStore } from "@/store/auth-store";

const LINKS = [
  { label: "Explore", href: "/#explore" },
  { label: "Destinations", href: "/#destinations" },
  { label: "Experiences", href: "/#experiences" },
  { label: "Trip Planner", href: "/#planner" },
  { label: "Guides", href: "/#guides" },
  { label: "Contact", href: "/contact" },
];

export function MarketingNavbar() {
  const [atTop, setAtTop] = useState(true);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  // Only the landing page has a full-bleed hero behind the navbar.
  const hasHero = pathname === "/";
  // Transparent (white text) only when over a hero and not yet scrolled.
  const transparent = hasHero && atTop;

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY <= 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        transparent
          ? "bg-transparent"
          : "border-border/40 bg-white/85 border-b shadow-sm backdrop-blur-lg"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <img
            src={transparent ? "/logo-horizontal-white.svg" : "/logo-horizontal.svg"}
            alt="LankaMate"
            className="h-9 w-auto"
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                transparent
                  ? "text-white/90 hover:bg-white/10 hover:text-white"
                  : "text-muted-foreground hover:text-primary hover:bg-primary/5"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href={isAuthenticated ? "/dashboard" : "/login"}
            className={`text-sm font-medium transition-colors ${
              transparent ? "text-white" : "text-foreground hover:text-primary"
            }`}
          >
            {isAuthenticated ? "Dashboard" : "Sign in"}
          </Link>
          <Link
            href={isAuthenticated ? "/trips/new" : "/register"}
            className="bg-primary hover:bg-primary/90 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-xl"
          >
            Plan my trip
          </Link>
        </div>

        <button
          className={`lg:hidden ${transparent ? "text-white" : "text-foreground"}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="border-border/40 bg-white/95 border-t backdrop-blur-lg lg:hidden"
        >
          <nav className="flex flex-col gap-1 px-6 py-4">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-foreground hover:bg-muted rounded-lg px-3 py-2.5 text-sm font-medium"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href={isAuthenticated ? "/trips/new" : "/register"}
              className="bg-primary mt-2 rounded-lg px-3 py-2.5 text-center text-sm font-semibold text-white"
            >
              Plan my trip
            </Link>
          </nav>
        </motion.div>
      )}
    </motion.header>
  );
}