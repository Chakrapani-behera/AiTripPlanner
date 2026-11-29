// testJobStatus.js
import { tripQueue } from "./queue/queue.js";
import dotenv from "dotenv";

dotenv.config();

(async () => {
  try {
    const job = await tripQueue.getJob("10"); // job id from previous enqueue output
    if (!job) {
      console.log("Job not found");
      return;
    }
    console.log("Job state:", await job.getState());
    console.log("Attempts made:", job.attemptsMade);
    console.log("Failed reason:", job.failedReason);
  } catch (e) {
    console.error(e);
  }
})();
