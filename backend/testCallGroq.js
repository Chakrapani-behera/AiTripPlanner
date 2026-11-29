import connectDB from "./config/db.js";
import Trip from "./models/trip.js";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Groq from "groq-sdk";
import SYSTEM_PROMPT from "./services/ai/systemPrompt.js";
import { buildTripPrompt } from "./services/ai/buildTripPrompt.js";
import { buildTripContext } from "./services/trip/tripBuildContext.js";
import { TripZodSchema } from "./validators/tripValidator.js";

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function run() {
    await connectDB();
    const trip = await Trip.findById("6a48f119477c1f190738b451");
    const userTripInput = TripZodSchema.parse(trip);
    const tripContext = await buildTripContext(userTripInput);
    const userPrompt = buildTripPrompt({ tripInput: userTripInput, tripContext });
    
    console.log("Calling Groq API...");
    const completion = await groq.chat.completions.create({
        "model": "llama-3.1-8b-instant",
        temperature: 0.2,
        response_format: { type: "json_object" },
        messages: [
            { role: "system", content: SYSTEM_PROMPT },
            { role: "user", content: userPrompt }
        ],
    });
    
    console.log("=== RAW AI RESPONSE ===");
    console.log(completion.choices[0].message.content);
    console.log("=======================");
    
    await mongoose.disconnect();
}

run().catch(console.error);
