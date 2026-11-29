import { searchPlaces } from "@/lib/api/trip"
import { Action, PlaceSuggestion } from "@/lib/types/trip.types"
import { safeApiCall } from "@/lib/utils/safeApiCall"
import { useEffect } from "react"
type UsePlaceSearchProps={
    id:string
    query:string,
    cache:{
        [key: string]: PlaceSuggestion[];
    },
    dispatch: React.Dispatch<Action>;
}
export const usePlaceSearch=({id,query,cache,dispatch}:UsePlaceSearchProps)=>{
    useEffect(()=>{
        query=query.trim()
        if(!query) return;
        const timer=setTimeout(async ()=>{
            if(cache[query]){
                        dispatch({type:"UPDATE_PLACE_SEARCH",payload:{id,search:{query,suggestions:cache[query]}}})
                        return;
                    }
                    const data=await safeApiCall(()=>searchPlaces(query)) 
                    if(data) {
                        dispatch({type:"UPDATE_PLACE_SEARCH",payload:{id,search:{query,suggestions:data}}})
                        dispatch({type: "SET_CACHE",payload:{query,data}})
                    }
        },500)
        return ()=>clearTimeout(timer)
    },[id,query,cache,dispatch])
    
}