import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",

  async redirects() {
    return [
      { source: "/persian", destination: "/portfolio/fa", permanent: true },
      { source: "/persian/pricing", destination: "/pricing", permanent: true },
    ];
  },

  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,

  turbopack: {
    rules: {
      "*.css": {
        condition: { not: { path: "*.module.css" } },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
