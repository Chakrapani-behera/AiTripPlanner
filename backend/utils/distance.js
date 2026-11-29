import {getDistance} from "geolib";
export const calculateDistanceKm=(sourceCoordinates,targetCoordinates)=>{
    return (getDistance({lat:sourceCoordinates.lat,lon:sourceCoordinates.lon},{lat:targetCoordinates.lat,lon:targetCoordinates.lon}))/1000 //in km 
}