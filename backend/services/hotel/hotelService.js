import { rankHotelForDestination } from "./hotelRankingService.js";
import { getOrSetCache } from "../../cache/cacheService.js";
export const getHotelsNearDestination = async (
  destination
) => {

  const { lat, lon } = destination.coordinates;

  return getOrSetCache({

    key: `hotels:${lat}:${lon}`,

    ttl: 60 * 60 * 24,

    fetcher: async () => {

      const url =
        `https://api.geoapify.com/v2/places` +
        `?categories=accommodation.hotel` +
        `&filter=circle:${lon},${lat},5000` +
        `&limit=50` +
        `&apiKey=${process.env.GEOAPIFY_API_KEY}`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Failed to fetch hotels");
      }

      const data = await response.json();

      return data.features
        .filter(
          feature =>
            feature.properties.name &&
            feature.properties.formatted
        )
        .map(feature => ({

          location: {
            id: feature.properties.place_id,

            placeName: feature.properties.name,

            address: feature.properties.formatted,

            coordinates: {
              lat: feature.properties.lat,
              lon: feature.properties.lon
            }
          },

          stars:
            feature.properties.raw?.stars ?? 0,

          rooms:
            feature.properties.accommodation?.rooms ?? 0,

          internetAccess:
            feature.properties.facilities?.internet_access ?? false,

          smoking:
            feature.properties.facilities?.smoking ?? false

        }));

    }

  });

};

export const topHotelRecommendation=async(tripInput)=>{

  let recommendations={}
  const {destinations}=tripInput                                                                                                     
  await Promise.all(destinations.map(async(destination)=>{
    const hotels=await getHotelsNearDestination(destination)
    const rankedHotels = rankHotelForDestination({hotels,tripInput,destination})
    
    // Return both full and pruned versions
    const aiVersion = rankedHotels.map(hotel => ({
      id: hotel.location.id,
      name: hotel.location.placeName,
      stars: hotel.score || hotel.stars || 0,
      address: hotel.location.address,
      coordinates: hotel.location.coordinates
    }));
    
    recommendations[destination.id]={
      full: rankedHotels,
      ai: aiVersion
    }
  }))
  return recommendations                                                                          
}