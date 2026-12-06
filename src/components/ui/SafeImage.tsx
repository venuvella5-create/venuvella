"use client";

import { useState } from "react";

import Image, { type ImageProps } from "next/image";

/**
 * Drop-in replacement for next/image, used for product and article pictures
 * that come from other websites or from your uploads.
 *
 * - It hides the page address from the image's host (no-referrer), which
 *   gets around "hotlink protection" that some shops use to block pictures
 *   shown on other sites.
 * - If a picture still fails to load, it shows Venuvella's neutral
 *   placeholder instead of a broken-image icon.
 */
export default function SafeImage({ src, alt, onError, ...props }: ImageProps) {
  const [failedSrc, setFailedSrc] = useState<ImageProps["src"] | null>(null);

  const failed = failedSrc === src;

  return (
    <Image
      {...props}
      src={failed ? "/placeholder.png" : src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={(event) => {
        setFailedSrc(src);
        onError?.(event);
      }}
    />
  );
}
