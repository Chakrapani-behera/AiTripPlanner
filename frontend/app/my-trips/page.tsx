"use client"
import MyTripCard from "@/components/trip/myTrip/MyTripCard";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { getAllTrips } from "@/lib/api/trip";
import { MyTripResponse } from "@/lib/types/trip.types";
import { safeApiCall } from "@/lib/utils/safeApiCall";
import { useEffect, useState } from "react";
const MyTrips=()=>{
const [loading,setLoading]=useState(true)
const [error,setError]=useState("")
const [response,setResponse]=useState<MyTripResponse[] | null >(null)
const fetchResponse=async()=>{
    const data=await safeApiCall(getAllTrips,{setError,setLoading})
    if(data?.tripDetails) setResponse(data.tripDetails)
}
useEffect(()=>{
    fetchResponse()
},[])
if(loading) return <div>Loading...</div>
return(
    <div>
         {response && <MyTripCard tripDetails={response}/> }
         {error && <ErrorMessage message={error}/>}
    </div>
   
    
)
}

export default MyTrips;