import { z } from "zod";

export const landingQuoteSchema = z.object({
  name: z.string().trim().min(1).max(150),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(7).max(30).regex(/^[+\d\s().-]+$/),
  buyerType: z.enum(["Fleet owner (5+ trucks)", "Owner-Operator", "Trucking Company", "Tire Shop/Reseller", "Other"]),
  fleetSize: z.enum(["1–2 trucks", "3–10 trucks", "11–25 trucks", "25+ trucks"]),
  tireType: z.enum(["Steer Tires", "Drive Tires", "Trailer Tires", "Mixed/Not Sure"]),
  timeframe: z.enum(["ASAP", "Within 1-2 weeks", "Within a month", "Just comparing prices"]),
  tireSize: z.string().trim().min(1).max(200),
});

export type LandingQuoteData = z.infer<typeof landingQuoteSchema>;

// Short form used by the TV ad page (/save30).
export const adQuoteSchema = z.object({
  name: z.string().trim().min(1).max(150),
  phone: z.string().trim().max(30).regex(/^[+\d\s().-]+$/).refine(value => value.replace(/\D/g, "").length >= 10),
  tireSize: z.string().trim().min(1).max(200),
});

export type AdQuoteData = z.infer<typeof adQuoteSchema>;
