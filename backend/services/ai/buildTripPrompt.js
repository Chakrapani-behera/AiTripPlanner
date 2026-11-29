import buildAttractionPrompt from "./promptSections/buildAttractionPrompt.js";
import buildTripDetails from "./promptSections/buildTripDetails.js";
import buildWeatherPrompt from "./promptSections/buildWeatherPrompt.js";
import { buildHotelPrompt } from "./promptSections/buildHotelPrompt.js";

export const buildTripPrompt = ({
  tripInput,
  tripContext
}) => {
  // Validate that we have destinations to work with
  if (!tripInput.destinations || tripInput.destinations.length === 0) {
    throw new Error("Cannot build trip prompt: destinations array is empty");
  }
  
  if (!tripContext || Object.keys(tripContext).length === 0) {
    throw new Error("Cannot build trip prompt: no trip context data available");
  }
  
  const sections = [buildTripDetails(tripInput)];

  for (const destination of Object.values(tripContext)) {
    sections.push(`
================================================

DESTINATION

${destination.destination.placeName}
`);
    
    // Prefer the lightweight AI list if the attraction service returned the { full, ai } shape
    const attractionsForAI = Array.isArray(destination.attractions)
      ? destination.attractions
      : (destination.attractions?.ai ?? destination.attractions);

    sections.push(
      buildAttractionPrompt(attractionsForAI)
    );


  }

  return sections.join("\n");
};
