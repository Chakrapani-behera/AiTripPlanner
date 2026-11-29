// testEnqueueRetry.js
import { tripQueue } from "./queue/queue.js";
import { TripZodSchema } from "./validators/tripValidator.js";
import dotenv from "dotenv";

dotenv.config();

// Use the same raw input as previous failing trip (from testInspectTrip output)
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
  title: "Hyderabad, TG, India - 3 Days"
};

// Validate and serialize for queue (Zod will coerce dates to Date objects)
const validated = TripZodSchema.parse(rawTripInput);

(async () => {
  try {
    const job = await tripQueue.add("generateAITrip", {
      tripId: "test-retry-001",
      userTripInput: validated
    });
    console.log("Enqueued job", job.id);
  } catch (e) {
    console.error("Failed to enqueue", e);
  }
})();
