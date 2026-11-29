const formatDate = (date) =>
  date.toISOString().split("T")[0];

const buildTripDetails = (tripInput) => `
TRIP DETAILS

Source:
${tripInput.source?.placeName ?? "Not specified"}

Destinations:
${tripInput.destinations
  .map((destination, index) => `${index + 1}. ${destination.placeName}`)
  .join("\n")}

Travel Dates:
${formatDate(tripInput.startDate)} to ${formatDate(tripInput.endDate)}

Travel Style:
${tripInput.travelStyle}
Travelers:
${tripInput.travelGroup.type} (${tripInput.travelGroup.count})

Budget:
₹${tripInput.budgetLimit}
`;

export default buildTripDetails;