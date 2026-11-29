import { publisher } from "./client.js";
export const publishTripStatus=async(tripId,progress,stage,status="processing")=>{
    try {
        console.log(`📡 Publishing trip status: tripId=${tripId}, progress=${progress}%, stage=${stage}, status=${status}`);
        await publisher.publish(`trip-status`,
        JSON.stringify({tripId,progress,stage,status})
    )
    } catch (error) {
        console.error("Error publishing trip status:", error);
    }
   
}