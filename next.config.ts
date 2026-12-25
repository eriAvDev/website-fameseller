import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/website-fameseller",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;