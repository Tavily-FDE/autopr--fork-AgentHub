import { Queue } from "bullmq";
import IORedis from "ioredis";

const connection = new IORedis(process.env.REDIS_URL || "redis://localhost:6379", {
  maxRetriesPerRequest: null,
});

export const taskQueue = new Queue("agent-tasks", { connection });

interface EnqueueTaskParams {
  taskId: string;
  agentId: string;
  workspaceId: string;
  input: string | Record<string, unknown>;
  priority: string;
  timeout: number;
}

export async function enqueueTask(params: EnqueueTaskParams) {
  const priorityMap: Record<string, number> = { high: 1, normal: 2, low: 3 };

  const job = await taskQueue.add("execute", params, {
    jobId: params.taskId,
    priority: priorityMap[params.priority] || 2,
    attempts: 3,
    backoff: {
      type: "exponential",
      delay: 1000,
    },
    removeOnComplete: { count: 1000 },
    removeOnFail: { count: 5000 },
  });

  return job;
}
