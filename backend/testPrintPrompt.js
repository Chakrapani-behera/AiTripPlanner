import connectDB from "./config/db.js";
import Trip from "./models/trip.js";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { buildTripPrompt } from "./services/ai/buildTripPrompt.js";
import { buildTripContext } from "./services/trip/tripBuildContext.js";
import { TripZodSchema } from "./validators/tripValidator.js";

dotenv.config();

async function run() {
    await connectDB();
    const trip = await Trip.findById("6a48f119477c1f190738b451");
    // Validate / coerce input
    const userTripInput = TripZodSchema.parse(trip);
    const tripContext = await buildTripContext(userTripInput);
    const userPrompt = buildTripPrompt({ tripInput: userTripInput, tripContext });
    
    console.log("=== GENERATED PROMPT ===");
    console.log(userPrompt);
    console.log("=========================");
    
    await mongoose.disconnect();
}

run().catch(console.error);
