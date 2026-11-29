import Trip from "../../models/trip.js";
import { TripZodSchema } from "../../validators/tripValidator.js";
import { generateTitle } from "../../helper/ai.js";
import { tripQueue } from "../../queue/queue.js";

const aiResponse = async (req, res) => {
  try {
    const userTripInput = TripZodSchema.parse(req.body);
    const userId = req.user.userid;
    
    const title = generateTitle(userTripInput);
    
    // Create trip with 'pending' status immediately
    const trip = await Trip.create({
        ...userTripInput, 
        user: userId, 
        title, 
        status: "pending"
    });

    // Start background job containing context details
    await tripQueue.add("generateAITrip", {
        tripId: trip._id.toString(),
        userTripInput
    }, {
        attempts: 3,
        backoff: { type: "exponential", delay: 5000 }
    });

    // Provide the fast instant response back to the client
    return res.status(200).json({ tripId: trip._id, status: "pending" });
    
  } catch (err) {
    if (err.name === "ZodError") {
         const errors = JSON.parse(err.message);
         const errorMessage = errors.map(e => e.path && e.path.length ? `${e.path[0]} - ${e.message}` : e.message).join(', ');
         return res.status(400).json({ error: errorMessage });
    }
    console.error("aiResponse error:", err);
    res.status(500).json({ error: err.message });
  }
}

export default aiResponse;