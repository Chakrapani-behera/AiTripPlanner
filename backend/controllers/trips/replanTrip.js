import Trip from "../../models/trip.js"
import { tripQueue } from "../../queue/queue.js"
import { ReplanSchema } from "../../validators/replanValidator.js"

const replanTrip=async(req,res)=>{
    try {
        const {tripId}=req.params
        const changes=ReplanSchema.parse(req.body)
        // Load trip and verify ownership
        const trip = await Trip.findById(tripId);
        if (!trip) {
            return res.status(404).json({ error: "Trip not found" });
        }
        if (trip.user.toString() !== req.user.userid) {
            return res.status(403).json({ error: "Unauthorized" });
        }

        const latestVersion = (trip.latestVersion || 1) + 1;
        await Trip.findByIdAndUpdate(tripId, { status: "pending", latestVersion, lastNotice: null });
        await tripQueue.add("replanTrip",{tripId,version: latestVersion,changes}, {
            attempts: 3,
            backoff: { type: "exponential", delay: 5000 }
        })
        res.json({
            tripId,
            status:"pending"

        });
    } catch (err) {
        if (err.name === "ZodError") {
            const issues = err.issues || err.errors || [];
            const errorMessage = issues.map(e => e.path && e.path.length ? `${e.path.join('.')}: ${e.message}` : e.message).join(', ');
            return res.status(400).json({ error: errorMessage || "Validation failed" });
        }
        console.error("replanTrip error:", err);
        res.status(500).json({ error: err.message || "Internal server error" });
    }
    
}
export default replanTrip;