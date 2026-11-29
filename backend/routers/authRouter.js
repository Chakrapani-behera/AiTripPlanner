import express from "express"
import { googleLogin } from "../controllers/auth/googleLogin.js";
import authenticateUser from "../middleware/authenticateUser.js";
import { signin,signup,generateNewAccessToken,getCurrentUser } from "../controllers/auth/user.js";
const router=express.Router()
router.post("/google",googleLogin);
router.post("/signin",signin);
router.post("/signup",signup);
router.post("/refresh-token",generateNewAccessToken)
router.get("/me",authenticateUser,getCurrentUser)
export default router