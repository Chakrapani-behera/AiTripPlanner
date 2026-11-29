import express from "express"
import { searchPlaces } from "../controllers/places/autocomplete.js"
const router = express.Router();
router.get("/autocomplete",searchPlaces)
export default router;