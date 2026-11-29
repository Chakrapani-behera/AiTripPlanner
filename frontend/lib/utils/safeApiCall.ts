
import { ApiError } from "../api/ApiError"

type safeApiCallOptions={
    setError?:(msg:string)=>void,
    setSessionExpired?:(v:boolean)=>void,
    setLoading?:(v:boolean)=>void
}
export const safeApiCall=async<T>(apiFn:()=>Promise<T>,options:safeApiCallOptions={})=>{
    try{
        options.setError?.("")
        options.setLoading?.(true)
        return await apiFn()
    }catch(error:any){
        console.log(error.message)
        if(error instanceof ApiError){  
            if(error.status==401){
                options.setSessionExpired?.(true)
                return null
            }
            options.setError?.(error.message)
            return null
        }
        options.setError?.("something went wrong")
        return null
    }
    finally{
        options.setLoading?.(false)
    }
}

