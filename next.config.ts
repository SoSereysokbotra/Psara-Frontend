import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next.js 16 blocks image optimization from private IPs by default. The
    // local gateway runs on localhost:8080 (see .env.example), so allow it
    // during local development only (rules F-20, F-33).
    dangerouslyAllowLocalIP: process.env.NODE_ENV !== "production",
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
      },
      {
        protocol: "https",
        hostname: "api.khmercraft.com",
      },
    ],
  },
};

export default nextConfig;
