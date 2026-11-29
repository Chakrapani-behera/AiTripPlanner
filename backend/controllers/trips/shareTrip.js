import createShareToken from "../../services/share/createShareToken.js";
import buildShareResponse from "../../services/share/buildShareResponse.js";

const shareTrip = async (req, res) => {
    try {
        const trip = req.trip;
        const token = await createShareToken(trip);
        res.json(buildShareResponse(token));
    } catch (err) {
        console.error("shareTrip error:", err);
        res.status(500).json({ error: err.message || "Failed to create share link" });
    }
};

export default shareTrip;