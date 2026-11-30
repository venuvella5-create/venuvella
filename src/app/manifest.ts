import type { MetadataRoute } from "next";

/**
 * Lets visitors install Venuvella on their phone or computer
 * ("Add to Home Screen" / "Install app"). Served at /manifest.webmanifest.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Venuvella",
    short_name: "Venuvella",
    description:
      "Discover what’s worth having. Thoughtful recommendations across beauty, home, fitness and style.",
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f8f4ec",
    theme_color: "#070c29",
    categories: ["shopping", "lifestyle"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      { name: "Latest articles", url: "/articles" },
      { name: "Shop products", url: "/products" },
    ],
  };
}
