import mongoose from "mongoose";
import connectDB from "./config/db.js";
import AIResponse from "./models/AIResponse.js";
import Trip from "./models/trip.js";

async function run() {
    await connectDB();
    const responses = await AIResponse.find().sort({ createdAt: -1 }).limit(1);
    console.log("=== LATEST AI RESPONSE ===");
    console.log(JSON.stringify(responses[0], null, 2));
    await mongoose.disconnect();
}

run().catch(console.error);
