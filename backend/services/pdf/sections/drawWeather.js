import { COLORS, FONT, FONT_SIZE, MARGIN, CONTENT_W } from "../pdfStyles.js";
import sectionHeading from "../../../helper/sectionHeading.js";

const PAGE_H = 842;
const PAGE_BOTTOM = PAGE_H - 65;

const drawWeather = (doc, weather) => {

    if (!weather || !Object.keys(weather).length) return;

    if (PAGE_BOTTOM - doc.y < 50) doc.addPage();

    sectionHeading(doc, "Weather Forecast");

    Object.values(weather).forEach(destination => {

        if (!destination) return;

        const destY = doc.y;
        doc.rect(MARGIN, destY, CONTENT_W, 18).fill("#eff6ff");
        doc
            .font(FONT.bold)
            .fontSize(FONT_SIZE.sub)
            .fillColor(COLORS.primary)
            .text(destination.destinationName ?? "", MARGIN + 8, destY + 4, {
                width: CONTENT_W - 16
            });
        doc.y = destY + 22;

        if (!destination.weather?.available) {
            doc
                .font(FONT.oblique)
                .fontSize(FONT_SIZE.body)
                .fillColor(COLORS.mutedText)
                .text(destination.weather?.reason ?? "Weather data unavailable.", MARGIN + 8, doc.y, {
                    width: CONTENT_W - 16
                });
            doc.y += 4;
            return;
        }

        (destination.weather.summary ?? []).forEach(item => {

            if (PAGE_BOTTOM - doc.y < 30) doc.addPage();

            const start = item.startDate
                ? new Date(item.startDate).toISOString().slice(0, 10)
                : "";
            const end = item.endDate
                ? new Date(item.endDate).toISOString().slice(0, 10)
                : "";

            const dateStr = start && end ? `${start}  to  ${end}` : start || end;

            doc
                .font(FONT.bold)
                .fontSize(FONT_SIZE.small)
                .fillColor(COLORS.primary)
                .text(dateStr, MARGIN + 8, doc.y, { width: CONTENT_W - 16 });

            (item.advice ?? []).forEach(advice => {
                doc
                    .font(FONT.regular)
                    .fontSize(FONT_SIZE.small)
                    .fillColor(COLORS.bodyText)
                    .text(`  - ${advice}`, MARGIN + 12, doc.y, { width: CONTENT_W - 24 });
            });

            doc.y += 4;

        });

        doc.y += 6;

    });

};

export default drawWeather;