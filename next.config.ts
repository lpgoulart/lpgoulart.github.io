import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages (https://lpgoulart.github.io).
 * `trailingSlash` emits /projects/<slug>/index.html so Pages can serve each route.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
