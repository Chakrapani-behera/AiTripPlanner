import connectDB from "./config/db.js";
import Trip from "./models/trip.js";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

async function run() {
    await connectDB();
    const trip = await Trip.findById("6a48f119477c1f190738b451");
    console.log("Trip destinations:", JSON.stringify(trip?.destinations, null, 2));
    console.log("Entire Trip Doc:", JSON.stringify(trip, null, 2));
    await mongoose.disconnect();
}

run().catch(console.error);
