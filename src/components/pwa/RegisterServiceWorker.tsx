"use client";

import { useEffect } from "react";

/** Registers the offline helper (public/sw.js) on the live site. */
export function RegisterServiceWorker() {
  useEffect(() => {
    if (
      !("serviceWorker" in navigator) ||
      process.env.NODE_ENV !== "production"
    ) {
      return;
    }

    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Not critical: the site works fine without it.
    });
  }, []);

  return null;
}
