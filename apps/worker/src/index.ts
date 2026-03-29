import { createWorker } from "./worker.js";
import { startHealthServer } from "./health.js";

async function main() {
  console.log("🚀 AgentHub Worker starting...");

  const worker = createWorker();
  const server = startHealthServer();

  const shutdown = async () => {
    console.log("Shutting down worker...");
    await worker.close();
    server.close();
    process.exit(0);
  };

  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);

  console.log("✅ AgentHub Worker ready");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
