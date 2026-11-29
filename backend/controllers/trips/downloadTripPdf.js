import Trip from "../../models/trip.js";
import AIResponse from "../../models/AIResponse.js";

import generateQRCode from "../../services/pdf/generateQRCode.js";
import generatePdf from "../../services/pdf/generatePdf.js";

const downloadTripPdf = async (req, res) => {

    try {

        const { tripId } = req.params;

        const trip = await Trip.findById(tripId);

        if (!trip) {
            return res.status(404).json({ error: "Trip not found" });
        }

        const plan = await AIResponse.findOne({
            trip: tripId,
            version: trip.latestVersion
        }).select("response recommendations");

        if (!plan) {
            return res.status(404).json({ error: "Trip plan not found" });
        }

        const qrCode = await generateQRCode(tripId);

        // Build a combined object with flat plan data + recommendations + trip title
        const planObj = plan.toObject({ flattenMaps: true });

        // Derive a human-readable title if the trip.title field is empty/undefined
        const resolvedTitle = trip.title?.trim() ||
            [trip.source?.placeName, ...(trip.destinations ?? []).map(d => d.placeName)]
                .filter(Boolean)
                .join(" → ") ||
            "My Trip";

        const tripData = {
            ...planObj.response,
            recommendations: planObj.recommendations,
            title: resolvedTitle
        };

        res.setHeader("Content-Type", "application/pdf");

        // Sanitize for Content-Disposition: ASCII fallback + RFC 5987 UTF-8 name
        const safeAsciiFilename = resolvedTitle
            .replace(/[^\x20-\x7E]/g, "")    // remove non-ASCII / control chars
            .replace(/["\/\\:*?<>|]/g, "_")   // replace header-unsafe chars
            .trim() || "trip";

        const encodedFilename = encodeURIComponent(`${resolvedTitle}.pdf`)
            .replace(/'/g, "%27");

        res.setHeader(
            "Content-Disposition",
            `attachment; filename="${safeAsciiFilename}.pdf"; filename*=UTF-8''${encodedFilename}`
        );

        const doc = await generatePdf(tripData, qrCode);
        doc.pipe(res);

    } catch (err) {

        console.error("[PDF] Error:", err);

        if (!res.headersSent) {
            res.status(500).json({ error: "Unable to generate PDF." });
        }

    }

};

export default downloadTripPdf;