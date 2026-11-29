import { z } from "zod";

const LocationSchema = z.object({
  id: z.string(),
  placeName: z.string(),
  coordinates: z.object({
    lat: z.number(),
    lon: z.number()
  })
});

export const TripZodSchema = z.object({
  source: LocationSchema,
  destinations: z.array(LocationSchema).min(1),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  travelGroup: z.object({
    type: z.enum(["solo", "couple", "family", "friends", "business"]),
    count: z.coerce.number().refine(v => v > 0, { message: "Must be positive" })
  }).superRefine((data, ctx) => {
    if (data.type === "solo" && data.count !== 1) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["count"], message: "Solo trip must have exactly 1 traveler" });
    }
    if (data.type === "couple" && data.count !== 2) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["count"], message: "Couple trip must have exactly 2 travelers" });
    }
  }),
  budgetLimit: z.coerce.number().default(0).refine(v => v > 0, { message: "Must be positive" }),
  travelStyle: z.enum(["budget", "mid_range", "luxury"]).default("mid_range"),
}).refine(data => data.endDate >= data.startDate, { message: "End date must be after start date", path: ["endDate"] });
