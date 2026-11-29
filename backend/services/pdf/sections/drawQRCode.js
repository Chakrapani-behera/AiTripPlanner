import { COLORS, FONT, FONT_SIZE, MARGIN, CONTENT_W, PAGE_H } from "../pdfStyles.js";

/**
 * Draws a compact, elegant inline QR code section.
 * Does NOT force a new page unless space on current page is less than 90pt.
 * @param {PDFDocument} doc
 * @param {Buffer}      qrBuffer  — raw PNG buffer
 */
const drawQRCode = (doc, qrBuffer) => {

    const PAGE_BOTTOM = PAGE_H - 40;
    const cardHeight = 80;

    // Only add a new page if remaining vertical space is less than the card height
    if (PAGE_BOTTOM - doc.y < cardHeight + 10) {
        doc.addPage();
    } else {
        doc.y += 10;
    }

    const cardY = doc.y;

    // Card background box
    doc.roundedRect(MARGIN, cardY, CONTENT_W, cardHeight, 6)
        .fillAndStroke("#f8fafc", COLORS.divider);

    // Left side content
    doc
        .font(FONT.bold)
        .fontSize(FONT_SIZE.sub)
        .fillColor(COLORS.primary)
        .text("Scan to View Trip in App", MARGIN + 14, cardY + 14, {
            width: CONTENT_W - 120
        });

    doc
        .font(FONT.regular)
        .fontSize(FONT_SIZE.small)
        .fillColor(COLORS.mutedText)
        .text(
            "Use your mobile camera or AI Trip Planner app to view live updates, maps, and offline itinerary details.",
            MARGIN + 14,
            cardY + 34,
            { width: CONTENT_W - 130, lineGap: 2 }
        );

    // Right side QR code image
    if (qrBuffer) {
        const qrSize = 64;
        const qrX = MARGIN + CONTENT_W - qrSize - 12;
        const qrY = cardY + 8;

        doc.roundedRect(qrX - 4, qrY - 4, qrSize + 8, qrSize + 8, 4)
            .fill(COLORS.white)
            .stroke(COLORS.divider);

        doc.image(qrBuffer, qrX, qrY, { width: qrSize, height: qrSize });
    }

    doc.y = cardY + cardHeight + 10;

};

export default drawQRCode;