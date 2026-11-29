import { COLORS, FONT, FONT_SIZE, MARGIN, CONTENT_W, PAGE_H } from "../pdfStyles.js";
import sectionHeading from "../../../helper/sectionHeading.js";

const formatINR = n => `Rs.${Number(n ?? 0).toLocaleString("en-IN")}`;

const drawDays = (doc, days) => {

    if (!days?.length) return;

    sectionHeading(doc, "Day-by-Day Itinerary");

    days.forEach((day) => {

        const PAGE_BOTTOM = PAGE_H - 40;

        // Ensure we don't start a day header if less than 50pt remains on the page
        if (PAGE_BOTTOM - doc.y < 50) doc.addPage();

        const headerY = doc.y;

        // Day header background
        doc.rect(MARGIN, headerY, CONTENT_W, 22).fill(COLORS.secondaryBg);

        // Day number badge (Left)
        doc.rect(MARGIN, headerY, 50, 22).fill(COLORS.primary);
        doc
            .font(FONT.bold)
            .fontSize(FONT_SIZE.body)
            .fillColor(COLORS.white)
            .text(`Day ${day.day}`, MARGIN, headerY + 6, { width: 50, align: "center" });

        // Day theme (Middle)
        doc
            .font(FONT.bold)
            .fontSize(FONT_SIZE.body)
            .fillColor(COLORS.primary)
            .text(day.theme ?? "", MARGIN + 58, headerY + 6, { width: CONTENT_W - 190 });

        // Day total cost pill (Integrated on Right side of header)
        if (day.dayCost != null) {
            const costText = `Total: ${formatINR(day.dayCost)}`;
            doc
                .font(FONT.bold)
                .fontSize(FONT_SIZE.small)
                .fillColor(COLORS.primary)
                .text(costText, MARGIN + CONTENT_W - 125, headerY + 6, {
                    width: 120,
                    align: "right"
                });
        }

        doc.y = headerY + 26;

        // Activities
        (day.activities ?? []).forEach((activity, aIdx) => {

            if (PAGE_BOTTOM - doc.y < 34) doc.addPage();

            const rowY = doc.y;
            const isEven = aIdx % 2 === 0;

            if (isEven) {
                doc.rect(MARGIN, rowY, CONTENT_W, 30).fill("#f8fafc");
            }

            // Time pill
            doc
                .font(FONT.bold)
                .fontSize(FONT_SIZE.small)
                .fillColor(COLORS.accent)
                .text(activity.time ?? "", MARGIN + 6, rowY + 4, { width: 55 });

            // Place name
            doc
                .font(FONT.bold)
                .fontSize(FONT_SIZE.body)
                .fillColor(COLORS.black)
                .text(activity.place ?? activity.title ?? "", MARGIN + 64, rowY + 3, {
                    width: CONTENT_W - 134
                });

            // Cost + distance meta
            const meta = [
                activity.cost != null ? `Rs.${Number(activity.cost).toLocaleString("en-IN")}` : null,
                activity.distance ? `${activity.distance} km` : null
            ].filter(Boolean).join("  •  ");

            doc
                .font(FONT.regular)
                .fontSize(FONT_SIZE.small)
                .fillColor(COLORS.mutedText)
                .text(meta, MARGIN + 64, rowY + 16, { width: CONTENT_W - 134 });

            doc.y = rowY + 32;

        });

        // Compact 6pt gap between days
        doc.y += 6;

    });

};

export default drawDays;