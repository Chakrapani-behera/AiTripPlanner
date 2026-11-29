import { calculateDistanceKm } from "../../utils/distance.js"
import { calculateHotelScore } from "./hotelScoringService.js"

export const rankHotelForDestination=({hotels,tripInput,destination})=>{
    const {travelStyle,travelGroup}=tripInput
    if (!hotels || hotels.length === 0) return [];
    return hotels.map((hotel)=>{
        const distance=calculateDistanceKm(destination.coordinates,hotel.location.coordinates)
        const score=calculateHotelScore({hotel,distance,travelGroup,travelStyle})
        return {
            ...hotel,
            score,
            distance
        }
    }).sort((a,b)=>b.score-a.score).slice(0,10)
}