import Groq from "groq-sdk";
import dotenv from "dotenv";

import Trip from "../../models/trip.js";
import AIResponse from "../../models/AIResponse.js";

import SYSTEM_PROMPT from "../../services/ai/systemPrompt.js";

import { getAIResponse } from "../../helper/ai.js";
import { enrichActivities } from "../../helper/enrichActivities.js";

import { buildTripPrompt } from "../../services/ai/buildTripPrompt.js";
import { buildTripContext } from "../../services/trip/tripBuildContext.js";

import { TripZodSchema } from "../../validators/tripValidator.js";

import { publishTripStatus } from "../../redis/publisher.js";
import { handleJobFailure } from "../../helper/handleJobFailure.js";
import { completeTrip, updateProgress } from "../../services/trip/tripStatusService.js";

dotenv.config();

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

const generateTrip = async (job) => {

    const { tripId, userTripInput: rawTripInput } = job.data;
        console.log(`[Worker] Started processing trip: ${tripId}`);
    
        try {
            console.log(`[Worker] Raw destinations count: ${rawTripInput?.destinations?.length}`, JSON.stringify(rawTripInput?.destinations?.[0]));
            // Re-parse with Zod to transform serialized Redis queue strings back into Date objects!
            const userTripInput = TripZodSchema.parse(rawTripInput);
            
            // Validate that destinations array is not empty after parsing
            if (!userTripInput.destinations || userTripInput.destinations.length === 0) {
                throw new Error("Trip input has no destinations. Data may have been corrupted during queue serialization.");
            }
            
            await updateProgress(
                tripId,
                5,
                "Creating your trip..."
            );
            const tripContext = await buildTripContext(userTripInput, tripId);
            await updateProgress(
                tripId,
                50,
                "Information collected successfully"
            );
            const userPrompt = buildTripPrompt({ tripInput: userTripInput, tripContext });
            
            // Log prompt length for debugging
            console.log(`[Worker] Generated prompt for trip ${tripId} (${userPrompt.length} characters, ${Object.keys(tripContext).length} destinations)`);
    
            const aiResult = await getAIResponse(userPrompt, SYSTEM_PROMPT, groq);
            await updateProgress(
                tripId,
                70,
                "AI is creating your itinerary..."
            );
    
            if (aiResult?.status === "error") {
                throw new Error(`AI Rejected: ${aiResult.reason}`);
            }
    
            const recommendations = { hotels: {}, attractions: {}, weather: {} };
            for (const [destId, context] of Object.entries(tripContext)) {
                const destinationName = context.destination.placeName;
                recommendations.hotels[destId] = { destinationName, hotels: Array.isArray(context.hotels) ? context.hotels : (context.hotels?.full ?? []) };

                // If the attraction service returned an object with { full, ai }, persist the full list,
                // but prompts will use the lightweight `ai` array.
                const attractionsToStore = Array.isArray(context.attractions)
                    ? context.attractions
                    : (context.attractions?.full ?? []);
                recommendations.attractions[destId] = { destinationName, attractions: attractionsToStore };
                recommendations.weather[destId] = { destinationName, weather: context.weather };
            }
            const days = enrichActivities(aiResult.data.days, Object.values(recommendations.attractions).flatMap(entry => entry.attractions));
            const enrichedAiResult = { ...aiResult.data, days };
            await updateProgress(
                tripId,
                90,
                "Finalizing recommendations..."
            );
            await AIResponse.create({
                trip: tripId,
                response: enrichedAiResult,
                recommendations
            });
    
            // Mark trip as successfully completed
            
            // Notify any connected SSE clients immediately
            await completeTrip(
                tripId,
                "Trip generated successfully"
            );
            console.log(`[Worker] Successfully completed trip: ${tripId}`);
    
            } catch (err) {

        if (
            err.status === 413 ||
            err.error?.error?.code === "rate_limit_exceeded"
        ) {

            await Trip.findByIdAndUpdate(
                tripId,
                {
                    status: "failed"
                }
            );

            await publishTripStatus(
                tripId,
                100,
                "Trip is too large. Please reduce destinations or travel duration.",
                "failed"
            );

            return;
        }

        const {
            isLastAttempt,
            maxAttempts
        } = handleJobFailure(job, err);

        if (isLastAttempt) {

            await Trip.findByIdAndUpdate(
                tripId,
                {
                    status: "failed"
                }
            );

            await publishTripStatus(
                tripId,
                0,
                "Trip generation failed.",
                "failed"
            );

        } else {

            console.log(
                `[Worker] Will retry trip ${tripId} (attempt ${job.attemptsMade + 1}/${maxAttempts})`
            );

        }

        throw err;
    }
}

export default generateTrip;