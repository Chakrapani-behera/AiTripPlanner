import { TripPlan } from "@/lib/types/trip.types"
import HotelCard from "./HotelCard"
import WeatherCard from "./WeatherCard"

const RecommendationCard = ({ recommendations }: { recommendations: TripPlan["recommendations"] | null | undefined }) => {
    if (!recommendations) return null;
    const { hotels = {}, weather = {} } = recommendations;
    return (
        <>
            {Object.entries(hotels).map(([destId, { destinationName, hotels: hotelList }]) => (
                <div key={destId} className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">Hotel Recommendations of :{destinationName}</h2>
                    <HotelCard hotels={hotelList} />
                    {weather[destId] && (
                        <WeatherCard weather={weather[destId].weather} />
                    )}
                </div>
            ))}
        </>
    );
};
export default RecommendationCard;