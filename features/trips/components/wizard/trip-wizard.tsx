"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MapPin,
  Calendar,
  Wallet,
  Heart,
  ArrowLeft,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useCreateTrip } from "@/features/trips/hooks/use-trips";
import {
  INTERESTS,
  TRAVEL_STYLES,
} from "@/features/trips/constants/trip.constants";
import type {
  Interest,
  TravelStyle,
} from "@/features/trips/types/trip.types";
import { WizardProgress, WizardShell } from "./wizard-ui";

const TOTAL = 4;

export function TripWizard() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const createTrip = useCreateTrip();

  const [title, setTitle] = useState("");
  const [baseLocationName, setBase] = useState("");
  const [startDate, setStart] = useState("");
  const [endDate, setEnd] = useState("");
  const [totalBudget, setBudget] = useState<string>("");
  const [travelStyle, setStyle] = useState<TravelStyle>("BALANCED");
  const [interests, setInterests] = useState<Interest[]>([]);

  const next = () => {
    setDir(1);
    setStep((s) => Math.min(s + 1, TOTAL - 1));
  };
  const back = () => {
    setDir(-1);
    setStep((s) => Math.max(s - 1, 0));
  };

  const toggleInterest = (v: Interest) =>
    setInterests((cur) =>
      cur.includes(v) ? cur.filter((i) => i !== v) : [...cur, v],
    );

  const canProceed = () => {
    if (step === 0) return title.trim().length > 0;
    if (step === 1) return startDate && endDate;
    return true;
  };

  const submit = () => {
    createTrip.mutate({
      title,
      baseLocationName: baseLocationName || undefined,
      startDate,
      endDate,
      totalBudget: totalBudget ? Number(totalBudget) : undefined,
      currency: "USD",
      travelStyle,
      interests,
    });
  };

  return (
    <WizardShell>
      <WizardProgress current={step} total={TOTAL} />

      <div className="relative">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={step}
            custom={dir}
            initial={{ opacity: 0, x: dir * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -40 }}
            transition={{ duration: 0.3 }}
          >
            {step === 0 && (
              <div>
                <StepHeader
                  icon={<MapPin className="size-6" />}
                  title="Where are you headed?"
                  subtitle="Name your trip and pick a base to explore from."
                />
                <div className="mt-8 space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="title">Trip name</Label>
                    <Input
                      id="title"
                      placeholder="My Sri Lanka Adventure"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      autoFocus
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="base">Base location (optional)</Label>
                    <Input
                      id="base"
                      placeholder="e.g. Colombo, Ella, Kandy"
                      value={baseLocationName}
                      onChange={(e) => setBase(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <StepHeader
                  icon={<Calendar className="size-6" />}
                  title="When are you travelling?"
                  subtitle="We'll size the itinerary to match your days."
                />
                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="start">Start date</Label>
                    <Input
                      id="start"
                      type="date"
                      value={startDate}
                      onChange={(e) => setStart(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="end">End date</Label>
                    <Input
                      id="end"
                      type="date"
                      value={endDate}
                      onChange={(e) => setEnd(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <StepHeader
                  icon={<Wallet className="size-6" />}
                  title="What's your style?"
                  subtitle="Set a budget and how you like to travel."
                />
                <div className="mt-8 space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="budget">Total budget (USD, optional)</Label>
                    <Input
                      id="budget"
                      type="number"
                      placeholder="1500"
                      value={totalBudget}
                      onChange={(e) => setBudget(e.target.value)}
                    />
                  </div>
                  <div className="space-y-3">
                    <Label>Travel style</Label>
                    <div className="grid gap-3 sm:grid-cols-3">
                      {TRAVEL_STYLES.map((s) => (
                        <button
                          key={s.value}
                          type="button"
                          onClick={() => setStyle(s.value)}
                          className={`rounded-xl border p-4 text-left transition-all ${
                            travelStyle === s.value
                              ? "border-primary bg-primary/5 ring-primary/20 ring-2"
                              : "hover:border-primary/40"
                          }`}
                        >
                          <p className="font-semibold">{s.label}</p>
                          <p className="text-muted-foreground mt-1 text-xs">
                            {s.description}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <StepHeader
                  icon={<Heart className="size-6" />}
                  title="What are you into?"
                  subtitle="Pick a few — this shapes your AI itinerary."
                />
                <div className="mt-8 flex flex-wrap gap-2.5">
                  {INTERESTS.map((i) => {
                    const active = interests.includes(i.value);
                    return (
                      <button
                        key={i.value}
                        type="button"
                        onClick={() => toggleInterest(i.value)}
                        className={`rounded-full border px-4 py-2.5 text-sm font-medium transition-all ${
                          active
                            ? "border-primary bg-primary text-white"
                            : "hover:border-primary/40"
                        }`}
                      >
                        <span className="mr-1">{i.emoji}</span>
                        {i.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-12 flex items-center justify-between">
        <Button
          variant="ghost"
          onClick={back}
          disabled={step === 0}
          className={step === 0 ? "invisible" : ""}
        >
          <ArrowLeft className="mr-1 size-4" />
          Back
        </Button>

        {step < TOTAL - 1 ? (
          <Button onClick={next} disabled={!canProceed()}>
            Continue
            <ArrowRight className="ml-1 size-4" />
          </Button>
        ) : (
          <Button onClick={submit} disabled={createTrip.isPending}>
            <Sparkles className="mr-1 size-4" />
            {createTrip.isPending ? "Creating…" : "Create trip"}
          </Button>
        )}
      </div>
    </WizardShell>
  );
}

function StepHeader({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div>
      <span className="bg-primary/10 text-primary flex size-12 items-center justify-center rounded-2xl">
        {icon}
      </span>
      <h1 className="mt-5 text-3xl font-bold tracking-tight">{title}</h1>
      <p className="text-muted-foreground mt-2">{subtitle}</p>
    </div>
  );
}