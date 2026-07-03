import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Remove the X-Powered-By header for security
  poweredByHeader: false,
  // Enable gzip compression
  compress: true,
  // Strict mode for catching React issues early
  reactStrictMode: true,
};

export default nextConfig;
