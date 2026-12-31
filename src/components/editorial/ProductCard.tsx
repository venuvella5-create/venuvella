import Image from "@/components/ui/SafeImage";
import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { shortProductName } from "@/lib/products/names";

/**
 * Compact product card, built to sit 2 across on phones and 5 to 6 across on
 * a laptop (like a shop listing). It shows the brand, a two-line title and a
 * "View" link; the full description lives on the product page.
 */
export function ProductCard({
  brand,
  name,
  image,
  slug,
}: {
  brand: string;
  name: string;
  /** Accepted for convenience; the compact card doesn't show it. */
  summary?: string;
  image: string;
  slug: string;
}) {
  return (
    <article className="group h-full">
      <Link
        href={`/products/${slug}`}
        title={name}
        className="flex h-full flex-col overflow-hidden rounded-xl border border-[var(--line)] bg-white transition duration-300 hover:border-[var(--amber)] hover:shadow-lg"
      >
        <div className="relative aspect-square overflow-hidden bg-[var(--surface)]">
          <Image
            src={image}
            alt={shortProductName(name)}
            fill
            sizes="(max-width: 640px) 46vw, (max-width: 1024px) 24vw, 190px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
          />
        </div>

        <div className="flex flex-1 flex-col p-2.5 sm:p-3">
          <p className="line-clamp-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
            {brand}
          </p>

          <h3 className="mt-1.5 line-clamp-2 min-h-[2.7em] text-[13px] font-medium leading-[1.35] tracking-tight">
            {shortProductName(name)}
          </h3>

          <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[10px] font-semibold uppercase tracking-[0.12em]">
            View
            <ArrowRight
              aria-hidden="true"
              size={11}
              className="transition-transform group-hover:translate-x-1"
            />
          </span>
        </div>
      </Link>
    </article>
  );
}
