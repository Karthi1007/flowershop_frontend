import type { NextConfig } from "next";

const API = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
const API_ORIGIN = new URL(API).origin;

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Hide the Next.js dev toolbar (the "N" / Insights button) in development
  devIndicators: false,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Product photos uploaded from the dashboard live on the API server;
  // serving them through this domain keeps image URLs on-site (good for image SEO).
  async rewrites() {
    return [{ source: "/uploads/:path*", destination: `${API_ORIGIN}/uploads/:path*` }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
