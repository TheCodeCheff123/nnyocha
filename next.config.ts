import type { NextConfig } from "next";

/**
 * Static export: `npm run build` writes the fully rendered site to ./out,
 * ready for any static host (Cloudflare Pages, Netlify, S3, cPanel...).
 * Cache Components / Partial Prefetching aren't supported with static export.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true, // about/index.html, so every static host serves /about/
  poweredByHeader: false,
  images: {
    // No image server in a static export; images are pre-compressed WebP/PNG.
    unoptimized: true,
  },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
