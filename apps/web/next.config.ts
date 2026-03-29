import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@agenthub/db",
    "@agenthub/validators",
    "@agenthub/types",
    "@agenthub/config",
  ],
};

export default nextConfig;
