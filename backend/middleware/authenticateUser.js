import jwt from "jsonwebtoken"
const authenticateUser=(req,res,next)=>{
    try{
        const token=req.cookies.accessToken;
        if(!token){
            return res.status(401).json({error:"access token not found"})
        }
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        req.user=decoded;
        next();
    }catch(e){
        console.log(e)
        res.status(401).json({error:"token may invalid or expired"})
    }
}
export default authenticateUser;