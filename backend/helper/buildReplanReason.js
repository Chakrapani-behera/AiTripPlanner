const buildReplanReason=(changes)=>{
    const reasons = [];
    if (changes.budget !== undefined) {
        reasons.push(`Budget changed to ₹${changes.budget}`);
    }

    if (changes.travelStyle) {
        reasons.push(`Travel style changed to ${changes.travelStyle}`);
    }
    if (changes.instructions) {
        reasons.push(
            `Instructions: ${changes.instructions}`
        );
    }

    const reason =
        reasons.length > 0
            ? reasons.join(" | ")
            : "Trip replanned";
    return reason;
        
}
export default buildReplanReason;