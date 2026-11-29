import Groq from "groq-sdk";
import dotenv from "dotenv";

import Trip from "../../models/trip.js";
import AIResponse from "../../models/AIResponse.js";

import SYSTEM_PROMPT from "../../services/ai/systemPrompt.js";

import { getAIResponse } from "../../helper/ai.js";
import { enrichActivities } from "../../helper/enrichActivities.js";

import { buildTripContext } from "../../services/trip/tripBuildContext.js";
import { buildReplanPrompt } from "../../services/ai/buildReplanPrompt.js";
import buildReplanReason from "../../helper/buildReplanReason.js";
import {
    updateProgress,
    completeTrip,
    rollbackTrip
} from "../../services/trip/tripStatusService.js";

import { handleJobFailure } from "../../helper/handleJobFailure.js";

dotenv.config();

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

const replanTrip = async (job) => {

    const {
        tripId,
        version,
        changes
    } = job.data;

    try {

        const trip = await Trip.findById(tripId);

        if (!trip) {
            throw new Error("Trip not found.");
        }

        // Find the most recent AIResponse for this trip (to use as base for replan)
        const previousPlan = await AIResponse
            .findOne({ trip: tripId })
            .sort({ version: -1 })
            .select("response");

        if (!previousPlan) {
            throw new Error("No previous itinerary found to replan from.");
        }

        await updateProgress(
            tripId,
            10,
            "Preparing your new itinerary..."
        );

        // Reconstruct tripInput from stored Trip document fields
        const tripInput = {
            source: trip.source,
            destinations: trip.destinations,
            startDate: trip.startDate,
            endDate: trip.endDate,
            travelStyle: trip.travelStyle,
            travelGroup: trip.travelGroup,
            budgetLimit: trip.budgetLimit
        };

        const tripContext = await buildTripContext(tripInput, tripId);

        await updateProgress(
            tripId,
            40,
            "Applying your changes..."
        );

        const prompt =
            buildReplanPrompt({
                previousPlan: previousPlan.response,
                tripInput,
                changes,
                tripContext
            });

        const aiResult =
            await getAIResponse(
                prompt,
                SYSTEM_PROMPT,
                groq
            );

        if (aiResult.status === "error") {

            throw new Error(
                aiResult.reason
            );

        }

        const recommendations = {
            hotels: {},
            attractions: {},
            weather: {}
        };

        for (const [destinationId, context] of Object.entries(tripContext)) {

            recommendations.hotels[destinationId] = {

                destinationName:
                    context.destination.placeName,

                hotels:
                    Array.isArray(context.hotels)
                        ? context.hotels
                        : context.hotels?.full ?? []

            };


            recommendations.attractions[destinationId] = {

                destinationName:
                    context.destination.placeName,

                attractions:
                    Array.isArray(context.attractions)
                        ? context.attractions
                        : context.attractions.full

            };

            recommendations.weather[destinationId] = {

                destinationName:
                    context.destination.placeName,

                weather:
                    context.weather

            };

        }

        const days =
            enrichActivities(
                aiResult.data.days,
                Object
                    .values(recommendations.attractions)
                    .flatMap(
                        item => item.attractions
                    )
            );

        await updateProgress(
            tripId,
            90,
            "Saving itinerary..."
        );

        await AIResponse.create({

            trip: tripId,

            version,
            reason:buildReplanReason(changes),

            response: {

                ...aiResult.data,

                days

            },

            recommendations

        });

        await completeTrip(
            tripId,
            "Trip replanned successfully."
        );

    }
    catch (err) {
        console.error("Replan job error:", err.message, err?.error?.code);

        if (
            err.status === 413 ||
            err.error?.error?.code === "rate_limit_exceeded"
        ) {

            // Trip too large to replan — roll back to last successful itinerary
            await rollbackTrip(
                tripId,
                "Trip is too large to replan. Reverted to last itinerary."
            );

            return;
        }

        const {
            isLastAttempt
        } = handleJobFailure(
            job,
            err
        );

        if (isLastAttempt) {

            // Final attempt failed — roll back to last successful itinerary
            await rollbackTrip(
                tripId,
                "Replan failed. Your previous itinerary has been restored."
            );

        }

        throw err;

    }

};

export default replanTrip;