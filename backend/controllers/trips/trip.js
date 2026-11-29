import Trip from "../../models/trip.js"
import AIResponse from "../../models/AIResponse.js"
export const getTripsById=async(req,res)=>{
    const {tripId}=req.params
    const {userid:userId}=req.user
    try {
        const trip=await Trip.findById(tripId)
        if(!trip){
            return res.status(404).json({error:"Trip not found"})
        }
        if(trip.user.toString()!==userId){
            return res.status(403).json({error:"Unauthorized access"})
        }
        // If the trip hasn't successfully generated the plan yet, return its status
        if (trip.status === "pending" || trip.status === "failed") {
            return res.json({ status: trip.status });
        }
        let tripPlan=await AIResponse.findOne({trip:tripId,version:trip.latestVersion}).select("response recommendations")
        if(!tripPlan){
            return res.status(404).json({
                error:"Trip plan not found"
            });
        }
        const aiResponse = tripPlan.toObject({ flattenMaps: true });
        const response = {
            ...aiResponse.response,
            recommendations: aiResponse.recommendations,
            title: trip.title,
            status: "completed",
            notice: trip.lastNotice || null,
            // Include original trip input metadata so frontend can offer replans
            tripInput: {
                source: trip.source,
                destinations: trip.destinations,
                startDate: trip.startDate,
                endDate: trip.endDate,
                travelStyle: trip.travelStyle,
                travelGroup: trip.travelGroup,
                budgetLimit: trip.budgetLimit
            }
        };
        res.json(response);
    } catch (error) {
        res.status(500).json({error:"Internal server error"})
    }
}
export const geTAllTrips=async(req,res)=>{
    const {userid:userId}=req.user
    try{
        // Show only successfully completed trips
        const rawTrips=await Trip.find({user:userId,status:"completed"}).sort({createdAt:-1}).select("-user -latestVersion -travelStyle")
        const tripDetails = rawTrips.map(trip => {
            const t = trip.toObject();
            t.tripId = t._id;
            return t;
        });
        return res.json({tripDetails})
    }catch(error){
        res.status(500).json({error:"Internal server error"})
    }
}