
import clients from "../../sse/tripClient.js";

const tripStatusStream = async (req, res) => {
    // authorizeTrip middleware already verified ownership and attached req.trip
    const tripId = req.trip._id.toString();
    // Set SSE headers
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders();
    clients.set(tripId, res);
    req.on("close", () => {
        clients.delete(tripId);
    });
};

export default tripStatusStream;
