export type signupUserData={
        username:string;
        email:string;
        password:string;
    }
export type signinUserData={
        email:string;
        password:string;
    }
export type User={
    id:string,
    username:string,
    email:string
}
export type AuthContextType={
    user:User | null,
    loading:boolean,
    fetchUser:()=>Promise<void>,
    sessionExpired:boolean,
    setSessionExpired:(value:boolean)=>void
    logoutUser:()=>Promise<void>
}
