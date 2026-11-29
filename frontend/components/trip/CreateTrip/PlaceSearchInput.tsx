
import { Input } from "@/components/ui/Input";
import { usePlaceSearch } from "@/hooks/usePlaceSearch";
import { inputChangeEvent } from "@/lib/types/events.types";
import { Action, Location, PlaceSuggestion, State } from "@/lib/types/trip.types";
import PlaceSuggestionCard from "./PlaceSuggestionCard";
type Props={
    state:State,
    dispatch:React.Dispatch<Action>,
    searchId:string
    onSelectLocation:(location:Location)=>void,
    name:string

}
const PlaceSearchInput=({state,dispatch,searchId,onSelectLocation,name}:Props)=>{
const search=state.placeSearches[searchId]
const query=search?.query??""

usePlaceSearch({id:searchId,query,cache:state.cache,dispatch})
const handleOnChange=(e:inputChangeEvent)=>{
    dispatch({type:"UPDATE_PLACE_SEARCH",payload:{id:searchId,search:{query:e.target.value}}})
}
const handleOnSelect=(place:PlaceSuggestion)=>{
    const location:Location={
        id:place.properties.place_id,
        placeName:place.properties.formatted,
        coordinates:{
            lat:place.properties.lat,
            lon:place.properties.lon
        }
    }
        onSelectLocation(location)
        dispatch({type:"UPDATE_PLACE_SEARCH",payload:{id:searchId,search:{query:location.placeName,show:false}}})

}    
// The timeout allows a suggestion click to happen before the list disappears.
const handleBlur = () => {
    setTimeout(() => {
        dispatch({
            type: "UPDATE_PLACE_SEARCH",
            payload: {
                id: searchId,
                search: {
                    show: false
                }
            }
        });
    }, 200);
};
const handleFocus=()=>{
    dispatch({type:"UPDATE_PLACE_SEARCH",payload:{id:searchId,search:{show:true}}})
}
return(
    <>
    <Input name={name} onChange={handleOnChange} value={query} onBlur={handleBlur} onFocus={handleFocus}/>
    <PlaceSuggestionCard show={search?.show??false} suggestions={search?.suggestions} onSelect={handleOnSelect}/>
    </>
    
)
}
export default PlaceSearchInput;

