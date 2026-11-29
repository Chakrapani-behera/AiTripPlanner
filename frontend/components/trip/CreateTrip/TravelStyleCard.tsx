import { Action, State, TRAVEL_STYLES, TravelerType } from "@/lib/types/trip.types"
import SelectField from "./SelectField"
type Props={
    state:State,
    dispatch:React.Dispatch<Action>

}
const TravelStyleCard=({state,dispatch}:Props)=>{
    const travelStyle=state.tripInput.travelStyle
     const handleOnSelectChange=(value:string)=>{
        dispatch({type:"SET_FIELD",payload:{name:"travelStyle",value}})
    }
    return(
        <SelectField value={travelStyle} onChange={handleOnSelectChange} options={TRAVEL_STYLES}/>
        
    )
}
export default TravelStyleCard