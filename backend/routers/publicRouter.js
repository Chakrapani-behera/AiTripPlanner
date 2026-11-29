import express from "express"
const router=express.Router()
import getSharedTrip from "../controllers/trips/getSharedTrip.js";
router.get(

    "/share/:token",

    getSharedTrip

);
export default router