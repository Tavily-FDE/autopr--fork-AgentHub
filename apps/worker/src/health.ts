import { createServer } from "http";
import { Queue } from "bullmq";
import IORedis from "ioredis";

let queue: Queue | null = null;

function getQueue(): Queue {
  if (!queue) {
    const connection = new IORedis(process.env.REDIS_URL || "redis://localhost:6379", {
      maxRetriesPerRequest: null,
    });
    queue = new Queue("agent-tasks", { connection });
  }
  return queue;
}

export function startHealthServer() {
  const port = parseInt(process.env.WORKER_PORT || "8080");

  const server = createServer(async (req, res) => {
    if (req.url === "/health" && req.method === "GET") {
      try {
        const q = getQueue();
        const [waiting, active, delayed, failed] = await Promise.all([
          q.getWaitingCount(),
          q.getActiveCount(),
          q.getDelayedCount(),
          q.getFailedCount(),
        ]);

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            status: "healthy",
            timestamp: new Date().toISOString(),
            service: "agenthub-worker",
            queue: { waiting, active, delayed, failed },
          })
        );
      } catch {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            status: "healthy",
            timestamp: new Date().toISOString(),
            service: "agenthub-worker",
          })
        );
      }
    } else {
      res.writeHead(404);
      res.end();
    }
  });

  server.listen(port, () => {
    console.log(`Health server listening on port ${port}`);
  });

  return server;
}
