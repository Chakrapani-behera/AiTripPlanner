import { Action, State, TRAVELER_TYPES, TravelerType } from "@/lib/types/trip.types"
import SelectField from "./SelectField"
type Props={
    state:State
    dispatch:React.Dispatch<Action>

}
const TravelGroup=({state,dispatch}:Props)=>{
    const travelGroup=state.tripInput.travelGroup
    const handleOnSelectChange=(value:string)=>{
        dispatch({type:"UPDATE_TRAVEL_GROUP",payload:{type:value as TravelerType}})
    }
    const handleOnInputChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        dispatch({type:"UPDATE_TRAVEL_GROUP",payload:{count:Number(e.target.value)}})
    }
    return(
        <div className="flex gap-2">
            <SelectField value={travelGroup.type} onChange={handleOnSelectChange} options={TRAVELER_TYPES}/>
                <input type="number" min={1} value={travelGroup.count} onChange={handleOnInputChange}
className="border rounded-md p-2 w-20"/>
    
        </div>
    )
}
export default TravelGroup;