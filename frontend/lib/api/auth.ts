import {
   signupUserData,
   signinUserData,
} from "../types/auth.types";
import fetchWithAuth
   from "./fetchWithAuth";

import publicFetch
   from "./publicFetch";

export const signUp = async (
   userData:signupUserData
)=>{

   return await publicFetch(
      "/api/auth/signup",
      {
         method:"POST",

         body:JSON.stringify(userData),

         credentials:"include"
      }
   );
}

export const signIn = async (
   userData:signinUserData
)=>{

   return await publicFetch(
      "/api/auth/signin",
      {
         method:"POST",

         body:JSON.stringify(userData),

         credentials:"include"
      }
   );
}

export const getUserData = async ()=>{

   return await fetchWithAuth(
      "/api/auth/me"
   );
}
export const signOut = async ()=>{
  

      return await publicFetch(
         "/api/auth/signout",
         {
            method:"POST",

            credentials:"include"
         }
      );
}