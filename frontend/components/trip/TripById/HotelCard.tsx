import { HotelRecommendation } from "@/lib/types/trip.types"
import Link from "next/dist/client/link"

const HotelCard=({hotels}:{hotels:HotelRecommendation[] | null | undefined})=>{
    return(
        <div>
            {  
                (hotels ?? []).filter(Boolean).map(({location,stars,rooms,internetAccess,distance},index)=>{
                    if (!location) return null;
                    return(
                        <div key={index} className="border rounded-lg p-6 mb-4">
                            <h2 className="text-2xl font-bold">{location.placeName}</h2>
                            <p>{location.address}</p>
                            {stars>0 && <p>Stars: {stars}</p>}
                            {rooms>0 && <p>Rooms: {rooms}</p>}
                            <p>Internet Access: {internetAccess ? "Yes" : "No"}</p>
                            <p>Distance: {distance} km</p>
                            {location.coordinates && (
                                <Link href={`https://www.google.com/maps/search/?api=1&query=${location.coordinates.lat},${location.coordinates.lon}`} className="text-blue-500 hover:underline">
                                    View Details
                                </Link>
                            )}
                        </div>
                    )
                })
            }
        </div>
    )
}
export default HotelCard