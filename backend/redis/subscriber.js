import { subscriber } from "./client.js";
import clients from "../sse/tripClient.js";
import { lastProgress } from "../sse/tripStatusStream.js";

const startTripSubscriber = async () => {
    try {
        await subscriber.subscribe("trip-status", (message) => {

            console.log("📨 Received trip status message:", message);

            const { tripId, progress, stage, status } =
                JSON.parse(message);

            // Always store the latest progress so late-connecting clients
            // can receive an immediate replay when they open the SSE stream.
            lastProgress.set(tripId, { tripId, progress, stage, status });

            const res = clients.get(tripId);

            if (!res) {
                console.log(`⚠️  No client connected for tripId: ${tripId}`);
                // Don't return early — progress is already saved above for replay
            } else {
                console.log(`✅ Sending to client: tripId=${tripId}, progress=${progress}%`);

                res.write(
                    `data: ${JSON.stringify({
                        tripId,
                        progress,
                        stage,
                        status,
                    })}\n\n`
                );
            }

            if (
                status === "completed" ||
                status === "failed"
            ) {
                if (res) {
                    res.end();
                    clients.delete(tripId);
                }
                // Clean up stored progress once the job is terminal
                lastProgress.delete(tripId);
            }

        });

        console.log("✅ Trip Subscriber Started");

    } catch (error) {
        console.error(
            "Error subscribing to trip status:",
            error
        );
    }
};

export default startTripSubscriber;