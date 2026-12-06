import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Load pictures straight from where they are stored (retailer CDNs,
    // your uploads, Unsplash) instead of re-processing each one on Vercel.
    // Vercel's image processing has monthly limits and fails for some
    // hosts, which left product pictures broken. Uploaded pictures are
    // already resized and compressed in the admin before they are saved.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
};

export default nextConfig;
