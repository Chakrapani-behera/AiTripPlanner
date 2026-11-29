import {z} from "zod";
export const userZodSchema=z.object({
    username:z
        .string()
        .min(3,"Username must be at least 3 characters")
        .max(50,"Username must be at most 50 characters"),
    email:z
        .email("invalid email format"),
    password:z
        .string()
        .min(6,"Password must be at least 6 characters")
        .optional(),
    provider:z
        .enum(["local","google"])
        .default("local"),
    refreshToken:z
        .string()
        .default(null),  
    refreshTokenExpiry:z
        .coerce.date()
        .default(null)
   

})
.refine((data)=>{
    if(data.provider==="local" && !data.password){
        return false
    }
    return true
    },
    {
    message:"Password is required when provider is local",
    path:["password"]

})

