import { Action, Location,State } from "@/lib/types/trip.types";
import PlaceSearchInput from "./PlaceSearchInput";
type Props={
    state:State,
    dispatch:React.Dispatch<Action>
    searchId:string,
    name:string
}
const DestinationSearch=({state,dispatch,searchId,name}:Props)=>{
    const onSelectLocation=(location:Location)=>{
        dispatch({type:"ADD_DESTINATION",payload:location})
    }
    const handleRemove=()=>{
        dispatch({type:"REMOVE_DESTINATION_SEARCH",payload:searchId})
        dispatch({type:"REMOVE_DESTINATION",payload:searchId})
    }
    return(
        <div className="flex gap-1">
            <PlaceSearchInput searchId={searchId} state={state} dispatch={dispatch} onSelectLocation={onSelectLocation}  name={name}/>
            <button  type="button" onClick={handleRemove}>Remove</button>
        </div>

    )
}

export default DestinationSearch;

