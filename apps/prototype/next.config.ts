import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  ...(process.env.GITHUB_PAGES === "true" ? { output: "export", basePath: "/agentum", trailingSlash: true, images: { unoptimized: true } } : {}),
  experimental: {
    instantInsights: { validationLevel: "manual-warning" },
  },
};

export default nextConfig;
