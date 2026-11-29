import { BACKEND_URL }
   from "../config/env";

import { ApiError }
   from "./ApiError";

const publicFetch = async (
   endpoint:string,
   options:RequestInit = {}
)=>{

   const url =
      `${BACKEND_URL}${endpoint}`;

   const init:RequestInit = {

      ...options,

      headers:{
         ...(options.headers || {}),

         "Content-Type":
            "application/json"
      },
      credentials:"include"
   }

   const response =
      await fetch(url,init);

   const data =
      await response.json();

   if(!response.ok){

      throw new ApiError(
         data.error ||
         "Something went wrong",

         response.status
      );
   }

   return data;
}

export default publicFetch;