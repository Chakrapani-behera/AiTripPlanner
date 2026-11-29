import clients from "./tripClient.js";

// Store the latest progress for each active trip so late-connecting clients
// immediately get the current state instead of seeing 0% forever.
export const lastProgress = new Map();

const tripStatusStream = async (req, res) => {

    const tripId = req.trip._id.toString();
    // Set headers for SSE
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders(); // flush the headers to establish SSE with client

    // Save this browser's connection
    clients.set(tripId, res);
    console.log(`🔌 SSE Client Connected: ${tripId}. Total clients: ${clients.size}`);

    // Replay the latest known progress immediately so the client doesn't start at 0%
    const latest = lastProgress.get(tripId);
    if (latest) {
        console.log(`🔄 Replaying last progress for ${tripId}: ${latest.progress}%`);
        res.write(`data: ${JSON.stringify(latest)}\n\n`);
    }

    req.on("close", () => {

        console.log(`🔌 SSE Client Disconnected: ${tripId}. Total clients: ${clients.size - 1}`);

        clients.delete(tripId);

    });
}
export default tripStatusStream;