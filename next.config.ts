import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Cloudflare Pages serves a static export: the docs and the registry JSON are
  // both static, so there is no server runtime to deploy.
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
