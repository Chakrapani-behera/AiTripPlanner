// testCheckStatus.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Trip from "./models/trip.js";

dotenv.config();

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const trip = await Trip.findById("test-retry-001");
    console.log("Trip status:", trip?.status ?? "not found");
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
})();
