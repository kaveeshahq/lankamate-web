import { jsPDF } from "jspdf";
import type { Itinerary } from "../types/itinerary.types";
import type { Trip } from "@/features/trips/types/trip.types";

// LankaMate palette, as RGB tuples for jsPDF.
const TEAL: [number, number, number] = [15, 118, 110];
const AMBER: [number, number, number] = [217, 119, 6];
const INK: [number, number, number] = [28, 25, 23];
const MUTED: [number, number, number] = [120, 113, 108];
const LINE: [number, number, number] = [231, 229, 228];

const PAGE_W = 210; // A4 width in mm
const PAGE_H = 297;
const MARGIN = 18;
const CONTENT_W = PAGE_W - MARGIN * 2;

const TIME_LABEL: { [key: string]: string } = {
  MORNING: "Morning",
  AFTERNOON: "Afternoon",
  EVENING: "Evening",
};

/**
 * Builds a printable PDF of a trip's itinerary.
 *
 * Drawn programmatically rather than rasterised from the DOM, so the text stays
 * selectable, page breaks fall in sensible places, and the file stays small.
 */
export function exportItineraryPdf(trip: Trip, itinerary: Itinerary) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  let y = 0;

  // ---- Header band ---------------------------------------------------------
  doc.setFillColor(...TEAL);
  doc.rect(0, 0, PAGE_W, 46, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text(trip.title, MARGIN, 22);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  const meta = [
    `${formatDate(trip.startDate)} – ${formatDate(trip.endDate)}`,
    `${trip.durationDays} days`,
    trip.baseLocationName,
    trip.totalBudget != null
      ? `${trip.currency} ${trip.totalBudget.toLocaleString()}`
      : null,
  ]
    .filter(Boolean)
    .join("   ·   ");
  doc.text(meta, MARGIN, 31);

  doc.setFontSize(8);
  doc.setTextColor(255, 255, 255);
  doc.text("LankaMate — AI travel companion for Sri Lanka", MARGIN, 39);

  y = 58;

  // ---- Overview ------------------------------------------------------------
  if (itinerary.overview) {
    doc.setTextColor(...INK);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    const lines = doc.splitTextToSize(itinerary.overview, CONTENT_W);
    doc.text(lines, MARGIN, y);
    y += lines.length * 5 + 8;
  }

  // ---- Days ----------------------------------------------------------------
  for (const day of itinerary.days ?? []) {
    y = ensureSpace(doc, y, 30);

    // Day heading
    doc.setDrawColor(...LINE);
    doc.setLineWidth(0.3);
    doc.line(MARGIN, y - 4, PAGE_W - MARGIN, y - 4);

    doc.setTextColor(...TEAL);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    const dayTitle = day.title
      ? `Day ${day.dayNumber} — ${day.title}`
      : `Day ${day.dayNumber}`;
    doc.text(dayTitle, MARGIN, y + 3);

    if (day.date) {
      doc.setTextColor(...MUTED);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.text(formatDate(day.date), PAGE_W - MARGIN, y + 3, { align: "right" });
    }
    y += 10;

    if (day.summary) {
      doc.setTextColor(...MUTED);
      doc.setFont("helvetica", "italic");
      doc.setFontSize(9);
      const lines = doc.splitTextToSize(day.summary, CONTENT_W);
      doc.text(lines, MARGIN, y);
      y += lines.length * 4.5 + 4;
    }

    // Activities
    for (const act of day.activities ?? []) {
      y = ensureSpace(doc, y, 26);

      // Time-of-day chip
      const timeLabel = act.timeOfDay ? TIME_LABEL[act.timeOfDay] : "";
      if (timeLabel) {
        doc.setFillColor(...AMBER);
        doc.roundedRect(MARGIN, y - 3.4, 20, 5, 1.2, 1.2, "F");
        doc.setTextColor(255, 255, 255);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(7);
        doc.text(timeLabel, MARGIN + 10, y, { align: "center" });
      }

      // Title + cost on one line
      doc.setTextColor(...INK);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10.5);
      doc.text(act.title, MARGIN + 24, y);

      if (act.estimatedCost != null) {
        doc.setTextColor(...TEAL);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(10);
        doc.text(
          `${trip.currency} ${act.estimatedCost}`,
          PAGE_W - MARGIN,
          y,
          { align: "right" },
        );
      }
      y += 5;

      if (act.locationName) {
        doc.setTextColor(...MUTED);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8.5);
        doc.text(act.locationName, MARGIN + 24, y);
        y += 4.5;
      }

      if (act.description) {
        doc.setTextColor(...INK);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        const lines = doc.splitTextToSize(act.description, CONTENT_W - 24);
        y = ensureSpace(doc, y, lines.length * 4.2 + 4);
        doc.text(lines, MARGIN + 24, y);
        y += lines.length * 4.2 + 1.5;
      }

      if (act.tip) {
        doc.setTextColor(...AMBER);
        doc.setFont("helvetica", "italic");
        doc.setFontSize(8.5);
        const lines = doc.splitTextToSize(`Tip: ${act.tip}`, CONTENT_W - 24);
        y = ensureSpace(doc, y, lines.length * 4 + 4);
        doc.text(lines, MARGIN + 24, y);
        y += lines.length * 4;
      }

      y += 5;
    }

    y += 4;
  }

  // ---- Emergency reference page -------------------------------------------
  doc.addPage();
  drawEmergencyPage(doc);

  // ---- Footers -------------------------------------------------------------
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setTextColor(...MUTED);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.text("Generated by LankaMate", MARGIN, PAGE_H - 10);
    doc.text(`${i} / ${pageCount}`, PAGE_W - MARGIN, PAGE_H - 10, {
      align: "right",
    });
  }

  const safeName = trip.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  doc.save(`lankamate-${safeName}.pdf`);
}

/** Adds a page if the next block wouldn't fit, and returns the new y. */
function ensureSpace(doc: jsPDF, y: number, needed: number): number {
  if (y + needed > PAGE_H - 22) {
    doc.addPage();
    return MARGIN + 6;
  }
  return y;
}

function drawEmergencyPage(doc: jsPDF) {
  doc.setFillColor(...TEAL);
  doc.rect(0, 0, PAGE_W, 30, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text("Emergency numbers", MARGIN, 19);

  let y = 46;
  const rows: [string, string][] = [
    ["Police emergency", "119"],
    ["Ambulance (Suwa Seriya, free)", "1990"],
    ["Fire & rescue", "110"],
    ["Tourism hotline", "1912"],
    ["Disaster management", "117"],
    ["Mental health helpline", "1926"],
  ];

  for (const [label, number] of rows) {
    doc.setTextColor(...INK);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text(label, MARGIN, y);

    doc.setTextColor(...TEAL);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text(number, PAGE_W - MARGIN, y, { align: "right" });

    doc.setDrawColor(...LINE);
    doc.setLineWidth(0.2);
    doc.line(MARGIN, y + 3.5, PAGE_W - MARGIN, y + 3.5);
    y += 13;
  }

  y += 6;
  doc.setTextColor(...MUTED);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  const notes = doc.splitTextToSize(
    "Dial these numbers directly — do not add +94 when calling from within Sri Lanka. " +
      "Police, fire and Suwa Seriya ambulance services are free of charge. " +
      "Emergency calls work on all networks, even with low credit.",
    CONTENT_W,
  );
  doc.text(notes, MARGIN, y);
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}