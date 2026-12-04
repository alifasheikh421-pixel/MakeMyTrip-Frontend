import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  experimental: {
    turbopack: {
      // This tells Turbopack to ignore missing export errors
      resolveExtensions: ['.js', '.jsx', '.ts', '.tsx'],
    },
  },
};

export default nextConfig;