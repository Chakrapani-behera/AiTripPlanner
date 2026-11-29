"use client"
import { useState } from "react"
import { Button } from "../../components/ui/Button"
import { Input } from "../../components/ui/Input"
import { signIn } from "../../lib/api/auth"
import { ErrorMessage } from "../../components/ui/ErrorMessage"
import { SuccessMessage } from "../../components/ui/SuccessMessage"
import {signinUserData} from "../../lib/types/auth.types"  
import {inputChangeEvent,formSubmitEvent} from "../../lib/types/events.types"
import { useAuth } from "@/context/AuthContext"
import { useRouter } from "next/navigation";
import Link from "next/link"
const Signin=()=>{
    const router = useRouter();
    const {fetchUser}=useAuth();
    const [userData,setUserData]=useState<signinUserData>({email:"", password:""});
    const [error,setError]=useState<string>("");
    const [loading,setLoading]=useState<boolean>(false);
    const [success,setSuccess]=useState<string>("");
    const handleInputChange=(e:inputChangeEvent)=>{
        const {name,value}=e.target;
        setUserData((prev:signinUserData)=>({...prev,[name]:value}));
    }
    const handleFormSubmit=async(e:formSubmitEvent)=>{
        e.preventDefault();
        try {
           setError("");
           setLoading(true);
           const data=await signIn(userData);
           setSuccess(data.message);
           setUserData({email:"", password:""});
           await fetchUser();
           router.push("/");
        } catch (error:any) {
            setSuccess("");
            setError(error.message);
        }
        finally{
            setLoading(false);
        }

    }
    
    return(
        <div className="min-h-screen flex items-center justify-center bg-black">
            <div className="m-4 p-4  sm:p-6 border rounded-lg max-w-md mx-auto shadow-md w-full bg-slate-900 border-slate-800">
                <form onSubmit={handleFormSubmit} method="post">
                    <Input name="email" value={userData.email} onChange={handleInputChange} type="email"/>
                    <Input name="password" value={userData.password} onChange={handleInputChange} type="password"/>
                    <Button type="submit" variants="primary" className="w-full" disabled={loading}>
                        {loading ? "Signing in..." : "Sign In"}
                    </Button>
                    {error && <ErrorMessage message={error} />}
                    {success && <SuccessMessage message={success} />}
                    
                </form>
                <p className="text-center text-sm text-gray-600 mt-4">
                    Don't have an account? <Link href="/signup" className="text-teal-400 hover:underline">Sign up</Link>
                </p>

            </div>
            
            
        </div>
    )
}
export default Signin;