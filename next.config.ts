import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      // Add your CDN / Cloudinary / S3 hostname here when you have real product images
    ],
  },

  // Silence known harmless Prisma build warnings in serverless environments
  serverExternalPackages: ["@prisma/client", "prisma"],
};

export default nextConfig;
