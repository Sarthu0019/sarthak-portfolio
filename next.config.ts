import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // Enables static HTML export
  images: {
    unoptimized: true, // Disables server-side image optimization
  },
  // UNCOMMENT the line below ONLY if your repo is NOT named "username.github.io"
  // basePath: "/sarthak-portfolio", 
};

export default nextConfig;