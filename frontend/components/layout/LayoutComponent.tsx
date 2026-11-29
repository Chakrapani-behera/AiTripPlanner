"use client"
import { useAuth } from "@/context/AuthContext";
import { SessionExpiredModal } from "./SessionExpiredModal";
import Navbar from "./Navbar";
const LayoutComponent=({children}:{children:React.ReactNode})=>{
    const {sessionExpired}=useAuth()
    return(
        <>
        {sessionExpired && <SessionExpiredModal/>}
        <Navbar/>
        {children}
        </>
    )
}
export default LayoutComponent;