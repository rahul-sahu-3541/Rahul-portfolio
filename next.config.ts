import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Enables Turbopack for development only.
    // Remove this line to enable in production.
    root: __dirname
  },
};

export default nextConfig;
