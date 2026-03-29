import { Worker, Job } from "bullmq";
import IORedis from "ioredis";
import { executeTask } from "./handlers/execute-task.js";

export function createWorker() {
  const connection = new IORedis(process.env.REDIS_URL || "redis://localhost:6379", {
    maxRetriesPerRequest: null,
  });

  const worker = new Worker(
    "agent-tasks",
    async (job: Job) => {
      console.log(`Processing job ${job.id} for agent ${job.data.agentId}`);
      return executeTask(job.data);
    },
    {
      connection,
      concurrency: parseInt(process.env.WORKER_CONCURRENCY || "10"),
    }
  );

  worker.on("completed", (job) => {
    console.log(`Job ${job.id} completed`);
  });

  worker.on("failed", (job, err) => {
    console.error(`Job ${job?.id} failed:`, err.message);
  });

  worker.on("error", (err) => {
    console.error("Worker error:", err);
  });

  return worker;
}
