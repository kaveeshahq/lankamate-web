"use client";

import { useAuthStore } from "@/store/auth-store";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-muted-foreground text-sm">
            {greeting()}, welcome back
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">
            {user?.name ?? "Traveller"}
          </h1>
        </div>
        <Button>
          <Link href="/trips/new">
            <Plus className="mr-1 size-4" />
            Plan a trip
          </Link>
        </Button>
      </div>

      <div className="bg-card mt-10 rounded-2xl border p-8">
        <p className="text-lg font-medium">Your journey starts here.</p>
        <p className="text-muted-foreground mt-2 max-w-md">
          Create a trip and let LankaMate build a personalized, day-by-day
          itinerary tailored to your interests, budget, and pace.
        </p>
        <Button className="mt-6" variant="secondary">
          <Link href="/trips">View my trips</Link>
        </Button>
      </div>
    </div>
  );
}

function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}
