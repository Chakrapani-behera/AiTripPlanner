import {z} from "zod"
const activitySchema=z.object({
    time:z
        .string()
        .regex(/^(0?[1-9]|1[0-2]):([0-5][0-9])\s?(AM|PM)$/,"Invalid time format, expected HH:MM AM/PM"),
    place:z
        .string()
        .min(1,"Place is required"),  
    cost:z
        .coerce
        .number()
        .default(0),
    distance:z
        .coerce
        .number()
        .default(0)
          
})
const daySchema=z.object({
    day:z
        .coerce
        .number()
        .min(1,"Day must be at least 1"),
    theme:z
        .string()
        .optional(),
    activities:z.array(activitySchema),
    dayCost:z
        .coerce
        .number()
        .min(0,"Day cost cannot be negative")
})
const cosBreakdownSchema=z.object({
    transport:z
               .coerce
               .number()
               .min(0,"Transport cost cannot be negative"),
    stay:z
        .coerce
        .number()
        .min(0,"Stay cost cannot be negative"),
    food:z
        .coerce
        .number()
        .min(0,"Food cost cannot be negative"),
    activities:z
               .coerce
               .number()
               .min(0,"Activities cost cannot be negative"),
    total:z
        .coerce
        .number()
        .min(0,"Total cost cannot be negative")

}).transform((data) => {
  // Auto-correct total to always equal the sum of components
  const correctedTotal = data.transport + data.stay + data.food + data.activities;
  return { ...data, total: correctedTotal };
})
const locationSchema=z.object({
  id:z
    .string(),
   placeName:z
    .string(),
   address:z
    .string(),
  coordinates:z.object({
      lat:z
        .coerce
        .number(),
      lon:z
        .coerce
        .number()
  })
})
const hotelRecommendationSchema = z.object({
  location: locationSchema,
  distance: z.coerce.number(),
  score: z.coerce.number(),

  stars: z.coerce.number().optional(),
  rooms: z.coerce.number().optional(),

  internetAccess: z.boolean().default(false),
  smoking: z.boolean().default(false),
  imageUrl:z.string().optional()
})
const weatherSchema = z.object({
  available: z.boolean(),

  reason: z.string().optional(),

  partialForecast: z.boolean().default(false),

  forecastEndDate: z.coerce.date().optional(),

  summary: z.array(
    z.object({
      startDate: z.coerce.date(),
      endDate: z.coerce.date(),
      advice: z.array(z.string())
    })
  ).default([])
});
const attractionRecommendationSchema=z.object({
  location:locationSchema,
  tourism:z
    .string()
    .optional(),
  historic:z
    .string()
    .optional(),
  artworkType:z
    .string()
    .optional(),
  categories:z
    .array(z.string)
    .default([]),
  imageUrl:z.string().optional()
})
const recommendationsSchema = z.object({
  hotels: z.record(
    z.string(),
    z.array(hotelRecommendationSchema)
  ).default({}),

  attractions: z.record(
    z.string(),
    z.array(attractionRecommendationSchema)
  ).default({}),

  weather: z.record(
    z.string(),
    weatherSchema
  ).default({})
});
export const AiResultSuccessZodSchema=z.object({
    // status must be exactly "success" and nothing else.
    status:z.
            literal("success"),
    data:z.object({
        days:z.
               array(daySchema)
               .min(1,"At least one day of itinerary is required"),
        costBreakdown:cosBreakdownSchema,
        warnings:z
                 .array(z.string())
                 .optional(),
        summary:z 
                .string()  
       
        })
 }).strict() // no extra keys allowed at the top level
export const AiResultFailureZodSchema=z.object({
    status:z
            .literal("error"),
    message:z
            .string(),
    reason:z
            .string()
}).strict() // no extra keys allowed