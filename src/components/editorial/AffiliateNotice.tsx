import Link from "next/link";

/** Short affiliate disclosure, shown near the top of pages with product links. */
export function AffiliateNotice() {
  return (
    <p className="mb-6 rounded-lg border border-[var(--line)] bg-[var(--warm)] px-4 py-3 text-xs leading-5 text-[var(--muted)]">
      Venuvella may earn a commission when you buy through links on this page,
      at no extra cost to you.{" "}
      <Link href="/affiliate-disclosure" className="underline">
        Learn more
      </Link>
      .
    </p>
  );
}
