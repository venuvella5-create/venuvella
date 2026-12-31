import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Send visitors and search engines from the old address to the real one,
  // so Google sees a single site.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "venuvella.vercel.app" }],
        destination: "https://venuvella.com/:path*",
        permanent: true,
      },
    ];
  },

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
