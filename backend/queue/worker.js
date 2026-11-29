import { Worker,UnrecoverableError } from "bullmq";
import dotenv from "dotenv";

import generateTrip from "./jobs/generateTrip.js";
import replanTrip from "./jobs/replanTrip.js";

dotenv.config();

const redisOptions = {
    url: process.env.REDIS_URL
};

const tripWorker = new Worker(
    "TripAIQueue",
    async (job) => {

        switch (job.name) {
            case "generateAITrip":
                return generateTrip(job);

            case "replanTrip":
                return replanTrip(job);

           default:
                throw new UnrecoverableError(
                    `Unknown job: ${job.name}`
                );
        }

    },
    {
        connection: redisOptions,
        concurrency: 5
    }
);

export default tripWorker;