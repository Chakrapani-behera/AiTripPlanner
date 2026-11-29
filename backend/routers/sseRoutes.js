import express from "express";
import tripStatusStream from "../sse/tripStatusStream.js";
import authorizeTrip from "../middleware/authorizeTrip.js";
const router = express.Router();
router.get("/trip-status/:tripId",authorizeTrip, tripStatusStream);

export default router;