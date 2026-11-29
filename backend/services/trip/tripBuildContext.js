import { topHotelRecommendation } from "../hotel/hotelService.js";
import { topAttractionRecommendation } from "../attraction/attractionService.js";
import { fetchWeather } from "../weather/weatherService.js";
import { publishTripStatus } from "../../redis/publisher.js";

export const buildTripContext = async (tripInput, tripId) => {
    if (tripId) {
        await publishTripStatus(
            tripId,
            15,
            "Finding hotels, attractions and weather..."
        );
    }
    const [
        hotels,
        attractions,
        weather
    ] = await Promise.all([

        topHotelRecommendation(tripInput),

        topAttractionRecommendation(tripInput),

        fetchWeather(tripInput)

    ])
    const tripContext = {};

    for (const destination of tripInput.destinations) {

        tripContext[destination.id] = {

            destination,

            hotels:
                hotels[destination.id] ?? [],

            attractions:
                attractions[destination.id] ?? [],

            weather:
                weather[destination.id] ?? null

        };

    }
    return tripContext;
};