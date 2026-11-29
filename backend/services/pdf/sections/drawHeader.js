import { COLORS, FONT, FONT_SIZE, MARGIN, PAGE_W, CONTENT_W } from "../pdfStyles.js";

/**
 * Draws a full-width navy hero banner with the trip title and brand name.
 */
const drawHeader = (doc, trip) => {

    // ── Hero background band ─────────────────────────────────────────────
    const bannerH = 110;
    doc.rect(0, 0, PAGE_W, bannerH).fill(COLORS.primary);

    // Orange accent strip at top
    doc.rect(0, 0, PAGE_W, 5).fill(COLORS.accent);

    // Brand name (top-right, small)
    doc
        .font(FONT.regular)
        .fontSize(FONT_SIZE.small)
        .fillColor(COLORS.accentLight)
        .text("AI TRIP PLANNER", MARGIN, 14, {
            width: CONTENT_W,
            align: "right"
        });

    // Trip title (large, centered)
    const titleText = trip.title || "Your Trip";
    doc
        .font(FONT.bold)
        .fontSize(FONT_SIZE.hero)
        .fillColor(COLORS.white)
        .text(titleText, MARGIN, 28, {
            width: CONTENT_W,
            align: "center",
            lineGap: 2
        });

    // Accent underline
    doc.rect(PAGE_W / 2 - 40, bannerH - 8, 80, 3).fill(COLORS.accent);

    // Move cursor below banner
    doc.y = bannerH + 16;
    doc.x = MARGIN;

};

export default drawHeader;