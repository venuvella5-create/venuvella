import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "You're offline",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <main className="container-shell py-24 text-center sm:py-32">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
        Venuvella
      </p>

      <h1 className="display-serif mt-4 text-4xl leading-tight sm:text-5xl">
        You&apos;re offline
      </h1>

      <p className="mx-auto mt-5 max-w-md text-base leading-7 text-[var(--muted)]">
        Check your internet connection, then try again. Your favourite
        stories and picks will be here when you&apos;re back.
      </p>

      <Link
        href="/"
        className="mt-8 inline-flex min-h-[46px] items-center justify-center rounded-full bg-[var(--ink)] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.13em] text-white"
      >
        Try again
      </Link>
    </main>
  );
}
