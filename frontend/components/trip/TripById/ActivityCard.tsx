import { Activity } from "@/lib/types/trip.types"

import Image from "next/image"
const ActivityCard=({activity}:{activity:Activity})=>{
    const {time,place,cost,attractionId,imageUrl,distance}=activity

    const activities=[{label:"Time",value:time},{label:"Place",value:place},{label:"Cost",value:cost},{label:"Distance",value:distance}]    
       
    return(
        <div className="flex flex-col bg-slate-900 rounded-lg p-4">
            {
            imageUrl ? 
                <Image src={imageUrl} alt={place} width={300} height={200} />
            : <p>No image available</p>
            }
            {
                activities.map((activity,index)=>(
                    <div key={index} className="text-white">
                        {activity.label === "Distance" ? (
                            distance > 0 ? `Distance: ${activity.value} km` : null
                        ) : (
                            `${activity.label}: ${activity.value}`
                        )}
                    </div>
                ))
            }
        </div>
    )
}
export default ActivityCard