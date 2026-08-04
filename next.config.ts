import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // Tells Next.js to load CSS/JS assets from your GitHub repository subpath
  basePath: "/sarthak-portfolio",
  assetPrefix: "/sarthak-portfolio",
};

export default nextConfig;