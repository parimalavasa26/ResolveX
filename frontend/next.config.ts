import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optimise heavy package imports — tree-shake only used icons/exports
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion", "recharts"],
  },

  // Compress HTTP responses with gzip
  compress: true,

  // Image optimization with modern formats
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 3600,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.dicebear.com",
      },
    ],
  },

  // Remove console.log in production builds
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },

  // Faster page loads — only SSR what's needed
  reactStrictMode: true,
};

export default nextConfig;
