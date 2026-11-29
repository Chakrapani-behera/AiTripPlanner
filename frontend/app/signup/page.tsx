"use client"
import Link from "next/link"
import { useState } from "react"
import { signUp } from "../../lib/api/auth"
import { ErrorMessage } from "../../components/ui/ErrorMessage"
import { SuccessMessage } from "../../components/ui/SuccessMessage"
import { Button } from "../../components/ui/Button"
import { Input } from "../../components/ui/Input"
import {signupUserData} from "../../lib/types/auth.types"
import {inputChangeEvent,formSubmitEvent} from "../../lib/types/events.types"
import { useRouter } from "next/navigation"
const Signup=()=>{
    const router=useRouter();
    const [error,setError]=useState<string>("");
    const [success,setSuccess]=useState<string>("");
    const [loading,setLoading]=useState<boolean>(false);
    const [userData,setUserData]=useState<signupUserData>({username:"", email:"", password:""});
    const handleInputChange=(e:inputChangeEvent)=>{
       const {name,value}=e.target;
        setUserData((prev:signupUserData)=>({...prev,[name]:value}));
    }
    const handleFormSubmit=async(e:formSubmitEvent)=>{
        e.preventDefault();
        try {
            setLoading(true);
            setError("");
            const data=await signUp(userData);
            setUserData({username:"", email:"", password:""});
            setSuccess(data.message);
        } catch (error:any) {
            setSuccess("");
            setError(error.message)
            
        }
        finally{
            setLoading(false);
        } 
    }
    if(success){
        setTimeout(()=>{ 
            setSuccess("")
            router.push("/signin")
        },3000)
    }
    return(
        <div className="min-h-screen flex flex-col items-center justify-center bg-black">
            <div className="m-4 p-4  sm:p-6 border rounded-lg max-w-md mx-auto shadow-xl w-full bg-slate-900 border-slate-800">
                <form onSubmit={handleFormSubmit} method="post">
                    <Input name="username" value={userData.username} onChange={handleInputChange}/>
                    <Input name="email" value={userData.email} onChange={handleInputChange} type="email"/>
                    <Input name="password" value={userData.password} onChange={handleInputChange} type="password"/>
                    <Button type="submit" variants="primary" className="w-full" disabled={loading}>
                        {loading?"Signing up...":"Sign Up"}
                    </Button>
                </form>
                <p className="text-center text-sm text-gray-600 mt-4">
                    Already have an account? <Link href="/signin" className="text-teal-400 hover:underline">Sign in</Link>
                </p>
                {error && <ErrorMessage message={error}/>}
                {success && <SuccessMessage message={success}/>}
            </div> 
        </div>
    )
} 

export default Signup;