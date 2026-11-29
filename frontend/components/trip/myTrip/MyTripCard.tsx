import {MyTripResponse} from "../../../lib/types/trip.types"
import TripInputCard from "./TripInputCard"
import  Link from "next/link"
const MyTripCard=({tripDetails}:{tripDetails:MyTripResponse[]})=>{
    return(
        <div>
            {
                tripDetails.map((trip)=>{
                    const {tripId,title,...tripInput}=trip
                    return(
                        <div className="flex flex-col" key={tripId}>
                            <TripInputCard tripInput={tripInput}/>
                            <Link href={`trips/${tripId}`}>{title}</Link>
                        </div>
                        
                    )
        })
            }
        </div>
    )
}
export default MyTripCard;