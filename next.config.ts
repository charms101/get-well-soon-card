import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // Assumes repository name is "get-well-soon-card". If named differently, update this!
  basePath: isProd ? "/get-well-soon-card" : "",
};

export default nextConfig;
