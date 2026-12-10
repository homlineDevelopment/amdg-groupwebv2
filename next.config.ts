import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Site content edited in /admin: include it with the server functions, and
  // never ship the local admin folder (.data).
  outputFileTracingIncludes: { "*": ["./content/site.json"] },
  outputFileTracingExcludes: { "*": [".data/**"] },
};

export default nextConfig;
