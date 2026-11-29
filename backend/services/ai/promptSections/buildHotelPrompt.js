export const buildHotelPrompt = (hotels = []) => {
  if (hotels.length === 0) {
    return `
HOTEL OPTIONS

No recommended hotels were found.
`;
  }

  const hotelList = hotels
    .map((hotel, index) => {
      const {
        location,
        distance,
        stars,
        rooms,
        internetAccess,
        smoking
      } = hotel;

      return `
${index + 1}.

Name:
${location.placeName}

Address:
${location.address}

Distance:
${distance.toFixed(1)} km

Stars:
${stars ?? "Unknown"}

Rooms:
${rooms ?? "Unknown"}

Internet:
${internetAccess ? "Yes" : "No"}

Smoking:
${smoking ? "Allowed" : "Not Allowed"}
`;
    })
    .join("\n");

  return `
HOTEL OPTIONS

Use these hotels whenever appropriate.

${hotelList}
`;
};