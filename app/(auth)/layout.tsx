import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-primary lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div className="text-primary-foreground/90 text-sm font-medium tracking-wide">
          LankaMate
        </div>

        <div className="space-y-6">
          <h1 className="text-primary-foreground text-5xl font-semibold leading-tight tracking-tight">
            Your AI travel
            <br />
            companion for
            <br />
            <span className="text-secondary">Sri Lanka</span>
          </h1>
          <p className="text-primary-foreground/80 max-w-sm text-lg">
            Plan smarter. Travel deeper. Let an intelligent local guide shape
            every day of your journey.
          </p>
        </div>

        <div className="text-primary-foreground/60 text-sm">
          From arrival to departure — always one step ahead.
        </div>

        <div className="bg-accent/20 pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl" />
        <div className="bg-secondary/20 pointer-events-none absolute -bottom-24 right-12 h-64 w-64 rounded-full blur-3xl" />
      </div>

      <div className="flex items-center justify-center bg-background px-6 py-12">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}