import { Action, State } from "@/lib/types/trip.types";
export const initialState: State = {
  tripInput: {
    source: null,
    destinations: [],
    startDate: "",
    endDate: "",
    budgetLimit: 0,
    travelStyle: "mid_range",
    travelGroup: {
      type: "solo",
      count: 1
    }
  },
  placeSearches: {
    source: {
      query: "",
      suggestions: [],
      show: false
    },
  destination_1: {
    query: "",
    suggestions: [],
    show: false
  }
},
    

  cache: {}
};
    
    export const routerFn=(state:State,action:Action)=>{
        switch(action.type){
            case "SET_FIELD":
                return {...state,tripInput:{...state.tripInput,[action.payload.name]:action.payload.value}}
            case "SET_SOURCE":
                return {...state,tripInput:{...state.tripInput,source:action.payload}}
            case "ADD_DESTINATION":
                    return {...state,tripInput:{...state.tripInput,destinations:[...state.tripInput.destinations,action.payload]}}
            case "REMOVE_DESTINATION":
                    return {...state,tripInput:{...state.tripInput,destinations:
                        state.tripInput.destinations.filter(destination=>destination.id!==action.payload)
                    }}
            case "UPDATE_TRAVEL_GROUP":
                    return {...state,tripInput:{...state.tripInput,travelGroup:{...state.tripInput.travelGroup,...action.payload}}}
            case "UPDATE_PLACE_SEARCH":
                    return {...state,placeSearches:{...state.placeSearches,[action.payload.id]:{...state.placeSearches[action.payload.id],...action.payload.search}}}
            case "ADD_DESTINATION_SEARCH":
                      return {
                        ...state,
                        placeSearches: {
                          ...state.placeSearches,
                          [action.payload]: {
                            query: "",
                            suggestions: [],
                            show: false,
                          },
                        },
                      };
            case "REMOVE_DESTINATION_SEARCH":
                      const {[action.payload]:removed,...remainingSearches}=state.placeSearches
                      return {...state,placeSearches:remainingSearches}
            case "SET_CACHE": 
                return {...state,cache:{...state.cache,[action.payload.query]:action.payload.data}}
            default:
                return state
        }
    }
