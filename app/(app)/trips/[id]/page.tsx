"use client";

import { use , useState} from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  MapPin,
  Wallet,
  ArrowLeft,
  RefreshCw,
  Download,
  Copy, Check,
} from "lucide-react";
import Link from "next/link";
import { useTrip } from "@/features/trips/hooks/use-trips";
import {
  interestMeta,
  STATUS_STYLES,
} from "@/features/trips/constants/trip.constants";
import {
  useItinerary,
  useGenerateItinerary,
} from "@/features/itinerary/hooks/use-itinerary";
import { GeneratePanel } from "@/features/itinerary/components/generate-panel";
import { DayTabs } from "@/features/itinerary/components/day-tabs";
import { exportItineraryPdf } from "@/features/itinerary/utils/export-pdf";
import { toast } from "sonner";
import { itineraryToText } from "@/features/itinerary/utils/itinerary-text";

export default function TripDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data: trip, isLoading: tripLoading } = useTrip(id);
  const { data: itinerary, isLoading: itinLoading } = useItinerary(id);
  const generate = useGenerateItinerary(id);

  const [copied, setCopied] = useState(false);

  const copyItinerary = async () => {
    if (!trip || !itinerary) return;
    try {
      await navigator.clipboard.writeText(itineraryToText(trip, itinerary));
      setCopied(true);
      toast.success("Itinerary copied — paste it anywhere");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy. Try the PDF download instead.");
    }
  };

  if (tripLoading) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="bg-muted/50 h-40 animate-pulse rounded-3xl" />
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-20 text-center">
        <p className="text-muted-foreground">Trip not found.</p>
        <Link href="/trips" className="text-primary mt-4 inline-block">
          Back to my trips
        </Link>
      </div>
    );
  }

  const status = STATUS_STYLES[trip.status];
  const hasItinerary = Boolean(itinerary && itinerary.days?.length);

  return (
    <div className="mx-auto max-w-4xl px-6 py-8">
      <Link
        href="/trips"
        className="text-muted-foreground hover:text-foreground mb-6 inline-flex items-center gap-1 text-sm"
      >
        <ArrowLeft className="size-4" />
        My trips
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="from-primary to-primary/80 relative overflow-hidden rounded-3xl bg-gradient-to-br p-8 text-white"
      >
        <div className="bg-accent/20 pointer-events-none absolute -right-16 -top-16 size-64 rounded-full blur-3xl" />
        <span
          className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${status.className}`}
        >
          {status.label}
        </span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight">{trip.title}</h1>

        <div className="mt-6 flex flex-wrap gap-6 text-sm text-white/90">
          <span className="flex items-center gap-2">
            <Calendar className="size-4" />
            {new Date(trip.startDate).toLocaleDateString()} –{" "}
            {new Date(trip.endDate).toLocaleDateString()} · {trip.durationDays}{" "}
            days
          </span>
          {trip.baseLocationName && (
            <span className="flex items-center gap-2">
              <MapPin className="size-4" />
              {trip.baseLocationName}
            </span>
          )}
          {trip.totalBudget != null && (
            <span className="flex items-center gap-2">
              <Wallet className="size-4" />
              {trip.currency} {trip.totalBudget.toLocaleString()}
            </span>
          )}
        </div>

        {trip.interests.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {trip.interests.map((i) => {
              const meta = interestMeta(i);
              return (
                <span
                  key={i}
                  className="rounded-full bg-white/15 px-3 py-1 text-xs backdrop-blur"
                >
                  {meta?.emoji} {meta?.label}
                </span>
              );
            })}
          </div>
        )}
      </motion.div>

      <Link
  href={`/trips/${id}/budget`}
  className="text-primary hover:text-primary/80 mt-4 inline-flex items-center gap-1 text-sm font-medium"
>
  View budget breakdown →
</Link>

      <div className="mt-10">
<div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight">Your itinerary</h2>
          {hasItinerary && !generate.isPending && (
            <div className="flex items-center gap-4">
              <button
                onClick={copyItinerary}
                className="text-muted-foreground hover:text-primary inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
              >
                {copied ? (
                  <Check className="text-accent size-4" />
                ) : (
                  <Copy className="size-4" />
                )}
                {copied ? "Copied" : "Copy"}
              </button>
              <button
                onClick={() => exportItineraryPdf(trip, itinerary!)}
                className="text-muted-foreground hover:text-primary inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
              >
                <Download className="size-4" />
                PDF
              </button>
              <button
                onClick={() => generate.mutate()}
                className="text-muted-foreground hover:text-primary inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
              >
                <RefreshCw className="size-4" />
                Regenerate
              </button>
            </div>
          )}
        </div>

        {itinLoading ? (
          <div className="bg-muted/50 h-64 animate-pulse rounded-3xl" />
        ) : hasItinerary && !generate.isPending ? (
          <DayTabs itinerary={itinerary!} />
        ) : (
          <GeneratePanel
            onGenerate={() => generate.mutate()}
            isPending={generate.isPending}
            hasExisting={hasItinerary}
          />
        )}
      </div>
    </div>
  );
}