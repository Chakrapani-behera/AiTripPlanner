import express from "express"
const router=express.Router()
import aiResponse from "../controllers/ai/aiResult.js"
router.post("/response",aiResponse);
// router.post("/make-cheaper",);
export default router;