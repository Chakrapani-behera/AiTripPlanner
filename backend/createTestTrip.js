// createTestTrip.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Trip from "./models/trip.js";
import { tripQueue } from "./queue/queue.js";
import { TripZodSchema } from "./validators/tripValidator.js";

dotenv.config();

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const rawTripInput = {
      source: {
        coordinates: { lat: 16.5115306, lon: 80.6160469 },
        id: "515713fa4f6d275440593ce75dabf3823040f00103f9015d42157000000000c002079203093532303030312b696e",
        placeName: "Vijayawada, AP, India"
      },
      destinations: [
        {
          coordinates: { lat: 17.360589, lon: 78.4740613 },
          id: "5127f33405579e5340591f4c8a8f4f5c3140f00101f9017710780000000000c00208",
          placeName: "Hyderabad, TG, India"
        }
      ],
      startDate: new Date("2026-07-10"),
      endDate: new Date("2026-07-12"),
      travelGroup: { type: "solo", count: 1 },
      travelStyle: "mid_range",
      budgetLimit: 10000,
      latestVersion: 1,
      title: "Hyderabad, TG, India - 3 Days",
      status: "pending"
    };
    const validated = TripZodSchema.parse(rawTripInput);
    // Use a generated ObjectId for the user field
    const userId = new mongoose.Types.ObjectId();
    const tripDoc = await Trip.create({ ...validated, user: userId });
    console.log("Created trip", tripDoc._id);
    const job = await tripQueue.add("generateAITrip", {
      tripId: tripDoc._id.toString(),
      userTripInput: validated
    }, { attempts: 3, backoff: { type: "exponential", delay: 5000 } });
    console.log("Enqueued job", job.id);
  } catch (e) {
    console.error(e);
  } finally {
    await mongoose.disconnect();
  }
})();
