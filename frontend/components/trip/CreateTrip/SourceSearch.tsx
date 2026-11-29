const SOURCE_SEARCH_ID = "source" as const;
import { Action, Location,  State } from "@/lib/types/trip.types";
import PlaceSearchInput from "./PlaceSearchInput";
type Props={
    state:State,
    dispatch:React.Dispatch<Action>

}
const SourceSearch=({state,dispatch}:Props)=>{
    const onSelectLocation=(location:Location)=>{
        dispatch({type:"SET_SOURCE",payload:location})
    }
    return(

        <PlaceSearchInput searchId={SOURCE_SEARCH_ID} state={state} dispatch={dispatch} onSelectLocation={onSelectLocation} name="source"/>
       
    )
}

export default SourceSearch;

