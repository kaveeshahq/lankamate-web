import { z } from "zod";

export const tripWizardSchema = z
  .object({
    title: z.string().min(1, "Give your trip a name"),
    baseLocationName: z.string().optional(),
    startDate: z.string().min(1, "Pick a start date"),
    endDate: z.string().min(1, "Pick an end date"),
    totalBudget: z.number().positive("Budget must be positive").optional(),
    currency: z.string().default("USD"),
    travelStyle: z.enum(["BUDGET", "BALANCED", "LUXURY"]),
    interests: z.array(z.string()),
  })
  .refine(
    (d) => new Date(d.endDate) >= new Date(d.startDate),
    { message: "End date must be after start date", path: ["endDate"] },
  );

export type TripWizardValues = z.infer<typeof tripWizardSchema>;