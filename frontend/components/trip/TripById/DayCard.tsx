import {Day } from "@/lib/types/trip.types";
import ActivityCard from "./ActivityCard";

const DayCard=({dayDetails}:{dayDetails:Day})=>{
    const {day,theme,activities,dayCost}=dayDetails
    return(
        <div className="border rounded-lg p-6">
            <h2 className="text-2xl font-bold">Day {day}</h2>
            <p>{theme}</p>
            <div className="space-y-3">
                {activities.map((activity,index)=>(
                    <ActivityCard key={index} activity={activity}/>
                ))}
            </div>
            <div>
                Day Cost: ₹{dayCost}
            </div>

        </div>
    )
}
export default DayCard;