import { COLORS, FONT, FONT_SIZE, MARGIN, CONTENT_W, PAGE_W } from "../pdfStyles.js";
import sectionHeading from "../../../helper/sectionHeading.js";

const CELL_W = (CONTENT_W - 8) / 4;  // 4 equal columns with 8px gap total
const CELL_H = 52;

const formatINR = n => `Rs.${Number(n ?? 0).toLocaleString("en-IN")}`;

const drawCostBreakdown = (doc, costBreakdown) => {

    if (!costBreakdown) return;

    sectionHeading(doc, "Cost Breakdown");

    const labels  = ["Transport", "Stay",   "Food",   "Activities"];
    const keys    = ["transport",  "stay",   "food",   "activities"];
    const bgColors = [COLORS.accentLight, "#eff6ff", "#f0fdf4", "#faf5ff"];

    const startX = MARGIN;
    const startY = doc.y;

    labels.forEach((label, i) => {

        const x = startX + i * (CELL_W + 2.5);
        const y = startY;

        // Card background
        doc.roundedRect(x, y, CELL_W, CELL_H, 6).fill(bgColors[i]);

        // Amount
        doc.font(FONT.bold).fontSize(FONT_SIZE.sub).fillColor(COLORS.primary)
            .text(formatINR(costBreakdown[keys[i]]), x + 4, y + 12, {
                width: CELL_W - 8,
                align: "center"
            });

        // Label
        doc.font(FONT.regular).fontSize(FONT_SIZE.small).fillColor(COLORS.mutedText)
            .text(labels[i], x + 4, y + 34, { width: CELL_W - 8, align: "center" });

    });

    doc.y = startY + CELL_H + 12;

    // Total row
    const totalBoxY = doc.y;
    doc.rect(MARGIN, totalBoxY, CONTENT_W, 24).fill(COLORS.primary);

    doc
        .font(FONT.bold)
        .fontSize(FONT_SIZE.sub)
        .fillColor(COLORS.white)
        .text(
            `TOTAL TRIP COST  :  ${formatINR(costBreakdown.total)}`,
            MARGIN + 10, totalBoxY + 7,
            { width: CONTENT_W - 20, align: "center" }
        );

    doc.y = totalBoxY + 30;
    doc.moveDown(0.5);

};

export default drawCostBreakdown;