"use client"
import { Button } from "@/components/ui/Button";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { createTrip } from "@/lib/api/trip";
import { safeApiCall } from "@/lib/utils/safeApiCall";
import { initialState, routerFn } from "@/reducers/tripReducer";
import { useRouter } from "next/navigation";
import { useState ,useReducer} from "react";
import SourceSearch from "./SourceSearch"
import DestinationManager from "./DestinationManager";
import TripFields from "./TripFields";
import TravelStyleCard from "./TravelStyleCard";
import TravelGroup from "./TravelGroup";
import { formSubmitEvent } from "@/lib/types/events.types";
const CreateTripForm=()=>{
    const router=useRouter();
    const [state,dispatch]=useReducer(routerFn,initialState)
    const [loading,setLoading]=useState<boolean>(false)
    const [error,setError]=useState<string>("")
    
    const validateForm = (): string | null => {
        if (!state.tripInput.source) {
            return "Please select a source location";
        }
        if (!state.tripInput.destinations || state.tripInput.destinations.length === 0) {
            return "Please add at least one destination";
        }
        if (!state.tripInput.startDate) {
            return "Please select a start date";
        }
        if (!state.tripInput.endDate) {
            return "Please select an end date";
        }
        if (state.tripInput.budgetLimit <= 0) {
            return "Please enter a valid budget";
        }
        return null;
    }
    
    const handleFormSubmit=async(e:formSubmitEvent)=>{
        e.preventDefault()
        const validationError = validateForm();
        if (validationError) {
            setError(validationError);
            return;
        }
        const response=await safeApiCall(()=>createTrip(state.tripInput),{setError,setLoading})
        if(response?.tripId) {
            router.push(`/trips/${response.tripId}`)

        }
    }
    return(
        <div className="w-full max-w-md mt-2">
            <form onSubmit={handleFormSubmit} method="POST">
                <SourceSearch state={state} dispatch={dispatch}/>
                <DestinationManager state={state} dispatch={dispatch}/>
                <TripFields state={state} dispatch={dispatch}/>
                <TravelStyleCard state={state} dispatch={dispatch}/>
                <TravelGroup state={state} dispatch={dispatch}/>
                <Button type="submit" variants="primary" className="w-full mt-4" disabled={loading || !state.tripInput.destinations?.length} >
                    {loading ? "Creating..." : "Create Trip"}
                </Button>
                {error && <ErrorMessage message={error} />}
            </form>
        </div>
    )
}
export default CreateTripForm;

