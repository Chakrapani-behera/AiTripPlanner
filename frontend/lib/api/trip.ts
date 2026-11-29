import { TripInput } from "../types/trip.types"
import fetchWithAuth from "./fetchWithAuth"
import publicFetch from "./publicFetch"
export const searchPlaces=async(input:string)=>{
    return await publicFetch(`/api/places/autocomplete?input=${input}`)
}
export const createTrip=async(tripInput:TripInput)=>{
return await fetchWithAuth("/api/ai/response", { method: "POST", body: JSON.stringify(tripInput) })
}
export const getTripById=async(tripId:string)=>{
    return await fetchWithAuth(`/api/trips/${tripId}`)
}
export const getAllTrips=async()=>{
    return await fetchWithAuth(`/api/trips/getAllTrips`)
}
export const createShareLink=async(tripId:string)=>{
    return await fetchWithAuth(`/api/trips/${tripId}/share`, { method: "POST" })
}
export const revokeShareLink=async(tripId:string)=>{
    return await fetchWithAuth(`/api/trips/${tripId}/share`, { method: "DELETE" })
}
export const downloadTripPdf=async(tripId:string)=>{
    return await fetchWithAuth(`/api/trips/${tripId}/pdf`,{},"blob")

}

