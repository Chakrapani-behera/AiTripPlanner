import { COLORS, FONT, FONT_SIZE, MARGIN, CONTENT_W } from "../pdfStyles.js";
import sectionHeading from "../../../helper/sectionHeading.js";

const drawSummary = (doc, trip) => {

    sectionHeading(doc, "Trip Summary");

    doc
        .font(FONT.oblique)
        .fontSize(FONT_SIZE.body)
        .fillColor(COLORS.bodyText)
        .text(trip.summary ?? "No summary available.", MARGIN, doc.y, {
            width: CONTENT_W,
            lineGap: 3
        });

    doc.y += 6;

};

export default drawSummary;