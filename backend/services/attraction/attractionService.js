import { rankAttractionForDestination } from "./attractionRankingService.js";
import { attachImageToAttractions } from "../image/imageService.js";
import { getOrSetCache } from "../../cache/cacheService.js";
import calculateNoOfDays from "../../utils/calculateNoOfDays.js";
export const getAttractionsNearDestination = async (
  destination
) => {
  const { lat, lon } = destination.coordinates;

  const cacheKey = `attractions:${destination.id}`;

  return getOrSetCache({
    key: cacheKey,

    ttl: 60 * 60 * 24, // 24 hours

    fetcher: async () => {

      const url =
        `https://api.geoapify.com/v2/places` +
        `?categories=entertainment,tourism.attraction` +
        `&filter=circle:${lon},${lat},10000` +
        `&limit=100` +
        `&apiKey=${process.env.GEOAPIFY_API_KEY}`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Failed to fetch attractions");
      }

      const data = await response.json();

      return data.features
        .filter(
          (feature) =>
            feature.properties.name &&
            feature.properties.formatted
        )
        .map((feature) => {

          const raw = feature.properties.raw ?? {};

          return {

            location: {

              id: feature.properties.place_id,

              placeName:
                feature.properties.name,

              address:
                feature.properties.formatted,

              coordinates: {
                lat: feature.properties.lat,
                lon: feature.properties.lon,
              },
            },

            tourism:
              raw.tourism ?? null,

            historic:
              raw.historic ?? null,

            artworkType:
              raw.artwork_type ?? null,
              
            categories:
              feature.properties.categories ?? [],
          };
        });
    },
  });
};
const calculateNoOfAttractionsToReturn = (tripInput) => {
  const days=calculateNoOfDays(tripInput)
  const noOfAttractions=Math.ceil(days*3.5)
  return noOfAttractions
}

// attractionRankingService.js
export const topAttractionRecommendation = async (tripInput) => {
    
    const recommendations = {};
    const noOfAttractionsToReturn = calculateNoOfAttractionsToReturn(tripInput);
    await Promise.all(
        tripInput.destinations.map(async (destination) => {
          
            const attractions =
                await getAttractionsNearDestination(destination);

      const ranked =
        rankAttractionForDestination({
          attractions,
          tripInput,
          destination,
          noOfAttractionsToReturn
        });

      // Attach images to the ranked results (full objects)
      const fullAttractions = await attachImageToAttractions(ranked);

      // Build a minimal representation for the AI to reduce token usage
      const aiAttractions = fullAttractions.map(a => ({
        id: a.location.id,
        name: a.location.placeName,
        score: a.score ?? null,
        // distance in meters (rounded)
        distanceMeters: a.distance != null ? Math.round(a.distance * 1000) : null,
        categories: a.categories ?? [],
        imageUrl: a.imageUrl ?? null
      }));

      // Store both full and pruned (ai) lists. Worker/persist layer will keep full list,
      // and prompt builder will prefer the lightweight `ai` list.
      recommendations[destination.id] = {
        full: fullAttractions,
        ai: aiAttractions
      };
        })
    );

    return recommendations;
};
/*
This is an important concept to understand because Redis stores everything as strings.

Example

Suppose your attractions are:

const attractions = [
  {
    name: "Tirumala Temple",
    score: 98
  },
  {
    name: "Sri Kapileswara Temple",
    score: 85
  }
];

When you save them to Redis, you can't store the JavaScript array directly.

So you do:

await redis.set(
    cacheKey,
    JSON.stringify(attractions)
);

JSON.stringify() converts the array into a string:

"[{\"name\":\"Tirumala Temple\",\"score\":98},{\"name\":\"Sri Kapileswara Temple\",\"score\":85}]"

Redis stores exactly that string.

Later...

When you retrieve it:

const cached = await redis.get(cacheKey);

cached is not an array.

It is a string:

console.log(typeof cached);

Output:

string

Its value is:

"[{\"name\":\"Tirumala Temple\",\"score\":98}]"
*/