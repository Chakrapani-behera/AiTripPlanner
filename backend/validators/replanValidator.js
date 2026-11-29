import {z} from "zod"
export const ReplanSchema = z.object({
    budget: z.number().positive().optional(),

    travelStyle: z
        .enum(["budget", "balanced", "luxury"])
        .optional(),

    instructions: z
        .string()
        .trim()
        .max(500)
        .optional()

}).refine(
    data =>
        Object.values(data).some(
            value => value !== undefined
        ),
    {
        message: "Provide at least one change for replanning."
    }
);