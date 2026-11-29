import { Queue } from "bullmq";

const redisOptions = {
    url: process.env.REDIS_URL
};

export const tripQueue = new Queue("TripAIQueue", {
    connection: redisOptions
});
