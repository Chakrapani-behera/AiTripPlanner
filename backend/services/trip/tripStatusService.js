import Trip from "../../models/trip.js";
import AIResponse from "../../models/AIResponse.js";
import { publishTripStatus } from "../../redis/publisher.js";

export const updateProgress = async (
    tripId,
    progress,
    stage
) => {

    await publishTripStatus(
        tripId,
        progress,
        stage
    );

};

export const completeTrip = async (
    tripId,
    stage = "Trip generated successfully"
) => {

    await Trip.findByIdAndUpdate(
        tripId,
        {
            status: "completed",
            lastNotice: null
        }
    );

    await publishTripStatus(
        tripId,
        100,
        stage,
        "completed"
    );

};

export const failTrip = async (
    tripId,
    stage = "Trip generation failed."
) => {

    await Trip.findByIdAndUpdate(
        tripId,
        {
            status: "failed",
            lastNotice: stage
        }
    );

    await publishTripStatus(
        tripId,
        0,
        stage,
        "failed"
    );

};

/**
 * Roll back a failed replan to the last successfully saved AIResponse version.
 * This prevents a failed replan from permanently "losing" a previously completed trip.
 */
export const rollbackTrip = async (
    tripId,
    stage = "Replan failed. Reverted to last successful itinerary."
) => {

    // Find the most recent AIResponse version for this trip
    const lastSuccessful = await AIResponse
        .findOne({ trip: tripId })
        .sort({ version: -1 })
        .select("version");

    if (lastSuccessful) {
        await Trip.findByIdAndUpdate(
            tripId,
            {
                status: "completed",
                latestVersion: lastSuccessful.version,
                lastNotice: stage
            }
        );

        await publishTripStatus(
            tripId,
            100,
            stage,
            "completed"
        );
    } else {
        // No saved plan at all — mark as failed
        await failTrip(tripId, stage);
    }

};