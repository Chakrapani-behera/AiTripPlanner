import express from "express"
import { geTAllTrips, getTripsById } from "../controllers/trips/trip.js"
import replanTrip from "../controllers/trips/replanTrip.js"
import authorizeTrip from "../middleware/authorizeTrip.js";
import shareTrip from "../controllers/trips/shareTrip.js";
import revokeShare from "../controllers/trips/revokeShare.js";
import downloadTripPdf from "../controllers/trips/downloadTripPdf.js";
const router = express.Router()

router.get("/getAllTrips", geTAllTrips)

router.get("/:tripId", getTripsById)

// Replan endpoint
router.post("/:tripId/replan", replanTrip)

router.post("/:tripId/share",authorizeTrip,shareTrip);

router.delete("/:tripId/share", authorizeTrip,revokeShare);
router.get("/:tripId/pdf",authorizeTrip,downloadTripPdf);
export default router