import { COLORS, FONT, FONT_SIZE, MARGIN, CONTENT_W } from "../services/pdf/pdfStyles.js";

/**
 * Draws a styled section heading with an orange left accent bar.
 * Uses fixed-pixel gaps instead of moveDown() to avoid whitespace accumulation.
 */
const sectionHeading = (doc, title) => {

    // Fixed 10pt gap before each section heading
    doc.y += 10;

    const y = doc.y;

    // Orange accent bar
    doc.rect(MARGIN, y, 4, FONT_SIZE.heading + 6)
        .fill(COLORS.accent);

    doc
        .font(FONT.bold)
        .fontSize(FONT_SIZE.heading)
        .fillColor(COLORS.primary)
        .text(title, MARGIN + 12, y + 3, { width: CONTENT_W - 12 });

    // Fixed 4pt gap then thin divider
    doc.y += 4;
    const lineY = doc.y;
    doc.moveTo(MARGIN, lineY)
        .lineTo(MARGIN + CONTENT_W, lineY)
        .strokeColor(COLORS.divider)
        .lineWidth(0.5)
        .stroke();

    // Fixed 6pt gap after heading before content
    doc.y += 6;
    doc.font(FONT.regular).fillColor(COLORS.bodyText);

};

export default sectionHeading;