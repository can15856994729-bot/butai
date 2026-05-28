import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ── Static export for Capacitor (mobile app) ──────────────────────
  // This generates an `out/` folder that Capacitor uses to build the APK.
  // The Vercel deployment also supports static export perfectly.
  output: "export",

  // Trailing slashes make routing work correctly in Capacitor's WebView
  trailingSlash: true,

  // Next.js image optimisation requires a server — disabled for static export.
  // Images still load; they just aren't resized server-side.
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
    ],
  },

  // Silence Prisma warnings in serverless/static environments
  serverExternalPackages: ["@prisma/client", "prisma"],
};

export default nextConfig;
