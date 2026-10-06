import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `next build` writes the whole site to `out/`, which is
  // deployed as Cloudflare Workers static assets (see wrangler.jsonc).
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
