import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  allowedDevOrigins: [
    "https://preview-chat-b088a5a5-a9c6-4ec8-9fc0-442e05c3a8ba.space-z.ai",
  ],
};

export default nextConfig;
