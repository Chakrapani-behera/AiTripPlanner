"use client"
import Link from "next/link"
import { Button } from "../ui/Button"
import { useAuth } from "@/context/AuthContext"
export const SessionExpiredModal=()=>{
    const {setSessionExpired}=useAuth()
    return(
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md text-center">
                <h2 className="text-2xl font-bold mb-4">Session Expired</h2>
                <p className="text-gray-600 mb-6">Your session has expired. Please sign in again to continue.</p>   
                <Link href="/signin">
                <Button onClick={() =>setSessionExpired(false)}> Sign In</Button></Link>    
            </div>
        </div>
    )

}   