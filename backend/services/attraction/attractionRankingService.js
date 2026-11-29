import { calculateDistanceKm } from "../../utils/distance.js"
import { calculateAttractionScore } from "./attractionScoringService.js"

export const rankAttractionForDestination=({tripInput,attractions,destination,noOfAttractionsToReturn})=>{
    const {travelGroup}=tripInput
    if (!attractions || attractions.length === 0) return [];
    return attractions.map((attraction)=>{
        const distance=calculateDistanceKm(destination.coordinates,attraction.location.coordinates)
        const score=calculateAttractionScore({attraction,travelGroup,distance})
        return(
            {
                ...attraction,
                score,
                distance
            }
        )
    })
    .sort((a,b)=>b.score-a.score) //descending order
    .slice(0,noOfAttractionsToReturn)
}