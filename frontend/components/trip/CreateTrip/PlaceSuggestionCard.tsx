import { PlaceSuggestion } from "@/lib/types/trip.types";
type Props={
    show:boolean,
    suggestions:PlaceSuggestion[],
    onSelect:(place:PlaceSuggestion)=>void
}
const PlaceSuggestionCard=({show,suggestions,onSelect}:Props)=>{
    if(!show || suggestions.length===0) return null
    return(
        <div className="flex flex-col border rounded-md">
            {
                suggestions.map((place, index)=>(
                    <button  key={`${place.properties.place_id}-${index}`} type="button" onMouseDown={()=>onSelect(place)}
                    className="text-left p-2 hover:bg-gray-100">
                        {place.properties.formatted}
                    </button>
                ))
            }
        </div>
    )
}
export default PlaceSuggestionCard;