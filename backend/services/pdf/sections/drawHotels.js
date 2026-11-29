import { COLORS, FONT, FONT_SIZE, MARGIN, CONTENT_W } from "../pdfStyles.js";
import sectionHeading from "../../../helper/sectionHeading.js";

const PAGE_H = 842;
const PAGE_BOTTOM = PAGE_H - 65;

const drawHotels = (doc, hotels) => {

    if (!hotels || !Object.keys(hotels).length) return;

    if (PAGE_BOTTOM - doc.y < 50) doc.addPage();

    sectionHeading(doc, "Hotel Recommendations");

    Object.values(hotels).forEach(destination => {

        if (!destination?.hotels?.length) return;

        // Destination sub-header
        const destY = doc.y;
        doc.rect(MARGIN, destY, CONTENT_W, 18).fill(COLORS.accentLight);
        doc
            .font(FONT.bold)
            .fontSize(FONT_SIZE.sub)
            .fillColor(COLORS.accent)
            .text(destination.destinationName ?? "", MARGIN + 8, destY + 4, {
                width: CONTENT_W - 16
            });
        doc.y = destY + 22;

        (destination.hotels ?? []).filter(Boolean).forEach((hotel, idx) => {

            if (!hotel?.location) return;

            if (PAGE_BOTTOM - doc.y < 40) doc.addPage();

            const rowY = doc.y;
            const bg = idx % 2 === 0 ? COLORS.secondaryBg : COLORS.white;
            doc.rect(MARGIN, rowY, CONTENT_W, 38).fill(bg);

            // Hotel name
            doc
                .font(FONT.bold)
                .fontSize(FONT_SIZE.body)
                .fillColor(COLORS.primary)
                .text(hotel.location.placeName ?? "Unknown Hotel", MARGIN + 8, rowY + 4, {
                    width: CONTENT_W - 100
                });

            // Stars (right-aligned)
            if (hotel.stars && hotel.stars > 0) {
                const stars = "*".repeat(Math.min(hotel.stars, 5));
                doc
                    .font(FONT.bold)
                    .fontSize(FONT_SIZE.body)
                    .fillColor(COLORS.accent)
                    .text(stars, MARGIN + CONTENT_W - 90, rowY + 4, {
                        width: 85,
                        align: "right"
                    });
            }

            // Address
            doc
                .font(FONT.regular)
                .fontSize(FONT_SIZE.small)
                .fillColor(COLORS.mutedText)
                .text(hotel.location.address ?? "", MARGIN + 8, rowY + 20, {
                    width: CONTENT_W - 16
                });

            doc.y = rowY + 42;

        });

        doc.y += 6;

    });

};

export default drawHotels;