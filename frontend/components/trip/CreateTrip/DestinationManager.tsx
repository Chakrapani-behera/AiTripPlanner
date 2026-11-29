import { Action, State } from "@/lib/types/trip.types"
import DestinationSearch from "./DestinationSearch"
import { Button } from "@/components/ui/Button"
 type Props={
        state:State
        dispatch:React.Dispatch<Action>
    
    }
const DestinationManager=({state,dispatch}:Props)=>{
   const destinationIds=Object.keys(state.placeSearches).filter((id)=>id!=="source");
   const handleAddDestination=()=>{
        dispatch({type:"ADD_DESTINATION_SEARCH",payload:crypto.randomUUID()})
   }
   return(
    <>
    {
        destinationIds.map((id,index)=>(
            <DestinationSearch  key={id}state={state} dispatch={dispatch} searchId={id} name={`destination-${index+1}`}/>
        ))
    }
    <Button type="button" onClick={handleAddDestination}>
        Add Destination
    </Button>
    </>
   )
}
export default DestinationManager