import drawHeader from "./sections/drawHeader.js";
import drawSummary from "./sections/drawSummary.js";
import drawWarnings from "./sections/drawWarnings.js";
import drawCostBreakdown from "./sections/drawCostBreakdown.js";
import drawDays from "./sections/drawDays.js";
import drawHotels from "./sections/drawHotels.js";
import drawWeather from "./sections/drawWeather.js";
import drawQRCode from "./sections/drawQRCode.js";

export const buildTripPdf = async ({
    doc,
    trip,
    qrCode
}) => {

    drawHeader(doc, trip);

    drawSummary(doc, trip);

    drawWarnings(doc, trip);

    drawCostBreakdown(doc, trip.costBreakdown);

    drawDays(doc, trip.days);

    if (trip.recommendations?.hotels) {
        drawHotels(doc, trip.recommendations.hotels);
    }

    if (trip.recommendations?.weather) {
        drawWeather(doc, trip.recommendations.weather);
    }

    drawQRCode(doc, qrCode);

};