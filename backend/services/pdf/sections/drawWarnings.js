import { COLORS, FONT, FONT_SIZE, MARGIN, CONTENT_W } from "../pdfStyles.js";
import sectionHeading from "../../../helper/sectionHeading.js";

const drawWarnings = (doc, trip) => {

    if (!trip.warnings?.length) return;

    sectionHeading(doc, "Warnings");

    trip.warnings.forEach(warning => {

        const boxY = doc.y;

        // Amber warning box
        doc.rect(MARGIN, boxY, CONTENT_W, 18)
            .fill(COLORS.warningBg);

        doc
            .font(FONT.regular)
            .fontSize(FONT_SIZE.body)
            .fillColor(COLORS.warning)
            .text(`▸  ${warning}`, MARGIN + 8, boxY + 4, {
                width: CONTENT_W - 16
            });

        doc.y = boxY + 22;

    });

    doc.y += 6;

};

export default drawWarnings;