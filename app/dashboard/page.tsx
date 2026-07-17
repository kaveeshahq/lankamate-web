"use client";

import { useAuthStore } from "@/store/auth-store";
import { useLogout } from "@/features/auth/hooks/use-auth";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const logout = useLogout();

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <p className="text-muted-foreground text-sm">Signed in as</p>
      <h1 className="mt-1 text-3xl font-semibold tracking-tight">
        {user?.name ?? "Traveller"}
      </h1>
      <p className="text-muted-foreground mt-1">{user?.email}</p>

      <div className="bg-card mt-8 rounded-xl border p-6">
        <p className="text-lg font-medium">Your dashboard is coming together.</p>
        <p className="text-muted-foreground mt-2">
          Next, we&apos;ll add your trips and AI itineraries here.
        </p>
      </div>

      <Button variant="outline" className="mt-8" onClick={logout}>
        Sign out
      </Button>
    </div>
  );
}