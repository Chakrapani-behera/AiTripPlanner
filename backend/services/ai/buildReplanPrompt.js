export const buildReplanPrompt = ({
    previousPlan,
    tripInput,
    tripContext,
    changes
}) => {
    const { instructions, ...structuredChanges } = changes || {};

    // Minimal previous plan — only what the AI needs to preserve/modify
    const compactPreviousPlan = previousPlan
        ? {
              costBreakdown: previousPlan.costBreakdown,
              days: (previousPlan.days || []).map((d) => ({
                  day: d.day,
                  activities: (d.activities || []).map((a) => ({
                      time: a.time,
                      place: a.place,
                      ...(a.attractionId ? { attractionId: a.attractionId } : {})
                  }))
              }))
          }
        : {};

    // Minimal trip meta — only the fields that drive the replan logic
    const tripMeta = tripInput
        ? {
              startDate: tripInput.startDate,
              endDate: tripInput.endDate,
              travelStyle: tripInput.travelStyle,
              travelGroup: tripInput.travelGroup,
              budgetLimit: tripInput.budgetLimit
          }
        : {};

    // Only top-6 attractions per destination with minimal fields
    const compactAttractions = Object.values(tripContext || {}).map((dest) => {
        const rawList = Array.isArray(dest.attractions)
            ? dest.attractions
            : dest.attractions?.ai || dest.attractions?.full || [];
        return {
            dest: dest.destination?.placeName || "Destination",
            list: rawList.slice(0, 6).map((a) => ({
                id: a.location?.id || a.id,
                name: a.location?.placeName || a.name || a.place
            }))
        };
    });

    return `Modify the existing itinerary below based on the user changes. Preserve everything not affected by the changes.

ITINERARY:${JSON.stringify(compactPreviousPlan)}
TRIP:${JSON.stringify(tripMeta)}
CHANGES:${JSON.stringify(structuredChanges)}
INSTRUCTIONS:${instructions || "none"}
ATTRACTIONS:${JSON.stringify(compactAttractions)}

Rules: Preserve unchanged days. Modify only affected days. Use only provided attractions or existing ones. costBreakdown.total MUST equal transport+stay+food+activities exactly.

Output ONLY JSON in one of these formats:
{"status":"success","data":{"days":[{"day":1,"theme":"","activities":[{"time":"09:00 AM","place":"","cost":0,"distance":0}],"dayCost":0}],"costBreakdown":{"transport":0,"stay":0,"food":0,"activities":0,"total":0},"warnings":[],"summary":""}}
{"status":"error","message":"","reason":""}`;
};