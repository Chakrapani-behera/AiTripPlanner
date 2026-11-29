import Trip from "../models/trip.js";
const authorizeTrip = async (req, res, next) => {

    const { tripId } = req.params;

    const trip = await Trip.findById(tripId);

    if (!trip) {
        return res.status(404).json({
            error: "Trip not found"
        });
    }

    if (trip.user.toString() !== req.user.userid) {
        return res.status(403).json({
            error: "Forbidden"
        });
    }

    req.trip = trip;

    next();
};
export default authorizeTrip;