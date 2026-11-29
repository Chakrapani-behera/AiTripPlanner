import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import aiRouter from "./routers/aiRouter.js"
import authRouter from "./routers/authRouter.js"
import cors from "cors"
import authenticateUser from "./middleware/authenticateUser.js";
import placeRouter from "./routers/placeRouter.js"
import tripsRouter from "./routers/tripRouter.js"
import startTripSubscriber from "./redis/subscriber.js";
import sseRoutes from "./routers/sseRoutes.js";
import publicRouter from "./routers/publicRouter.js"
import "./queue/worker.js";

dotenv.config();
const app = express();
app.use(express.json())
app.use(cookieParser())
app.use(cors({
  origin:"http://localhost:3000",
  credentials:true
}))
const port = process.env.PORT;
connectDB();
await startTripSubscriber();
app.use("/api/ai", authenticateUser, aiRouter);
app.use("/api/auth",authRouter);
app.use("/api/places",placeRouter)
app.use("/api/trips",authenticateUser,tripsRouter)
app.use("/api/sse",authenticateUser, sseRoutes);
app.use("/api/public",publicRouter)
app.get("/",(_,res)=>{
  res.status(200).send("welcome to our ai trip planner website")
})
app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});
