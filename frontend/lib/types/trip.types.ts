
export type PlaceSuggestion={
    properties:{
        formatted: string;
        place_id: string;
        lat:number
        lon:number,

    }
}
export type PlaceField = "source" | "destinations";
export type Location = {
  id: string;
  placeName: string;
  coordinates: {
    lat: number;
    lon: number;
  };
};


export type RecommendationLocation =
    Location & {

        address: string;

    };

export type HotelRecommendation = {

    location: RecommendationLocation;

    stars: number;

    rooms: number;

    internetAccess: boolean;

    smoking: boolean;

    score: number;

    distance: number;

    

};


export type WeatherSummary = {

    available: boolean;

    reason: string | null;

    partialForecast: boolean;

    forecastEndDate: string | null;

    summary: {

        startDate: string;

        endDate: string;

        advice: string[];

    }[];

};
export const TRAVELER_TYPES=["solo","couple","family" ,"friends" ,"business"] as const;
export const TRAVEL_STYLES=["budget" , "mid_range" , "luxury",] as const;
export type TravelStyle=typeof TRAVEL_STYLES[number]
export type TravelerType=typeof TRAVELER_TYPES[number]
export type TripInput={
    source:Location | null
    destinations:Location[] 
    startDate:string
    endDate:string
    budgetLimit:number
    travelStyle:TravelStyle
    travelGroup:{
      type: TravelerType
      count:number
    }
}
export type EditableTripField ="startDate"| "endDate"| "budgetLimit"| "travelStyle";
export type PlaceSearch={
  query:string,
  suggestions:PlaceSuggestion[]
  show:boolean
}
export type PlaceSearches= {
  [id: string]: PlaceSearch
}
export  type InputField={
    name:keyof TripInput,
    type:string,
    suggestion?:boolean
}
export type State={
    tripInput:TripInput,
    placeSearches:PlaceSearches
    cache:{
        [key:string]:PlaceSuggestion[]
    }
}
export type Action =
  | {
      type: "SET_FIELD";
      payload: {
        name: EditableTripField;
        value: TripInput[EditableTripField];
      };
    }
  | {
      type: "SET_SOURCE";
      payload: Location;
    }
  | {
      type: "ADD_DESTINATION";
      payload: Location;
    }
  | {
      type: "REMOVE_DESTINATION";
      payload: string; 
    }
  | {
      type: "UPDATE_TRAVEL_GROUP";
      payload: Partial<TripInput["travelGroup"]>;
    }
  | {
      type: "SET_CACHE";
      payload: {
        query: string;
        data: PlaceSuggestion[];
      };
    }
  | {
    type: "UPDATE_PLACE_SEARCH";
    payload: {
      id: string;
      search: Partial<PlaceSearch>;
    };
  }
  |
  {
    type: "ADD_DESTINATION_SEARCH";
    payload: string
}
  |
  {
    type: "REMOVE_DESTINATION_SEARCH";
    payload: string
  }
    
export type Activity = {
  time: string;
  place: string;
  attractionId: string;
  cost: number;
  distance: number;
  imageUrl: string | null;
};

export type Day = {
  day: number;
  theme?: string;
  activities: Activity[];
  dayCost: number;
};

export type CostBreakdown = {
  transport: number;
  stay: number;
  food: number;
  activities: number;
  total: number;
};

export type TripPlan = {
  title: string;
  days: Day[];
  costBreakdown: CostBreakdown;
  warnings: string[];
  summary: string;
  recommendations: {
    hotels: Record<string, { destinationName: string; hotels: HotelRecommendation[] }>;
    weather: Record<string, { destinationName: string; weather: WeatherSummary }>;
  };
}
export type MyTripResponse = TripInput & {
  tripId: string;
  title: string;
  
};
