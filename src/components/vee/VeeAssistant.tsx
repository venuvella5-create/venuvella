"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { X } from "lucide-react";

import { SocialLinks } from "@/components/social/SocialLinks";
import { VeeAvatar } from "@/components/vee/VeeAvatar";

type Item = {
  type: "product" | "article";
  title: string;
  href: string;
  image: string | null;
  label: string;
  blurb: string | null;
};

const HIDDEN_PREFIXES = [
  "/admin",
  "/go",
  "/offline",
  "/privacy",
  "/terms",
  "/cookies",
  "/contact",
  "/affiliate-disclosure",
  "/editorial-policy",
];

const NUDGE_KEY = "venuvella-vee-nudged";

const QUICK_LINKS = [
  { label: "Beauty", href: "/beauty" },
  { label: "Home", href: "/home" },
  { label: "Fitness", href: "/fitness" },
  { label: "Style", href: "/style" },
  { label: "Celebrity Fashion", href: "/celebrity-fashion" },
  { label: "Deals", href: "/deals" },
  { label: "All products", href: "/products" },
];

function Recommendations({ items }: { items: Item[] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="flex gap-3 rounded-xl p-1 transition hover:bg-[var(--warm)]"
        >
          {item.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.image}
              alt=""
              className="h-16 w-16 flex-none rounded-lg object-cover"
            />
          ) : (
            <div className="h-16 w-16 flex-none rounded-lg bg-[var(--warm)]" />
          )}

          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              {item.label}
            </p>
            <p className="line-clamp-2 text-sm font-semibold leading-5 text-[var(--ink)]">
              {item.title}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}

/**
 * Vee, Venuvella's virtual guide: a small floating button that opens a card
 * with quick links and picks for the page being read. After a visitor has
 * scrolled part-way down a page she also offers her picks once.
 */
export function VeeAssistant() {
  const pathname = usePathname();

  // Everything is stored with the page it belongs to, so it is ignored
  // automatically once the visitor moves to another page.
  const [loaded, setLoaded] = useState<{ path: string; items: Item[] } | null>(null);
  const [nudgePath, setNudgePath] = useState<string | null>(null);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const requested = useRef<string | null>(null);

  const hidden = HIDDEN_PREFIXES.some((prefix) => pathname.startsWith(prefix));

  const load = useCallback(async () => {
    if (requested.current === pathname) {
      return;
    }

    requested.current = pathname;

    try {
      const response = await fetch(
        `/api/recommendations?path=${encodeURIComponent(pathname)}`
      );

      if (!response.ok) {
        return;
      }

      const data = (await response.json()) as { items?: Item[] };

      setLoaded({ path: pathname, items: data.items ?? [] });
    } catch {
      // Not critical: Vee still shows her quick links.
    }
  }, [pathname]);

  useEffect(() => {
    if (hidden) {
      return;
    }

    try {
      if (sessionStorage.getItem(NUDGE_KEY) === "1") {
        return;
      }
    } catch {
      // storage unavailable: carry on
    }

    let fired = false;

    function onScroll() {
      if (fired) {
        return;
      }

      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

      if (scrollable <= 0 || window.scrollY / scrollable <= 0.4) {
        return;
      }

      fired = true;

      void load().then(() => setNudgePath(pathname));
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [hidden, load, pathname]);

  if (hidden) {
    return null;
  }

  const items = loaded && loaded.path === pathname ? loaded.items : [];
  const isOpen = openPath === pathname;
  const showNudge = !isOpen && nudgePath === pathname && items.length > 0;

  function toggle() {
    if (isOpen) {
      setOpenPath(null);
      return;
    }

    setOpenPath(pathname);
    setNudgePath(null);
    void load();
  }

  function dismissNudge() {
    setNudgePath(null);

    try {
      sessionStorage.setItem(NUDGE_KEY, "1");
    } catch {
      // ignore
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3">
      {isOpen && (
        <section
          role="dialog"
          aria-label="Vee, Venuvella’s virtual guide"
          className="w-[340px] max-w-[calc(100vw-2rem)] rounded-2xl border border-[var(--line)] bg-white p-5 shadow-2xl"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <VeeAvatar size={44} />
              <div>
                <p className="text-sm font-semibold leading-5">Vee</p>
                <p className="text-[11px] leading-4 text-[var(--muted)]">
                  Venuvella&apos;s virtual guide
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpenPath(null)}
              aria-label="Close Vee"
              className="text-[var(--muted)] transition hover:text-[var(--ink)]"
            >
              <X size={18} />
            </button>
          </div>

          <p className="mt-4 text-sm leading-6">
            Hi, I&apos;m Vee! I look for top-rated products so you don&apos;t
            have to. What are you looking for?
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {QUICK_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpenPath(null)}
                className="rounded-full border border-[var(--line)] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] transition hover:border-[var(--amber)] hover:bg-[var(--warm)]"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {items.length > 0 && (
            <div className="mt-5 border-t border-[var(--line)] pt-4">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                Vee recommends
              </p>
              <Recommendations items={items} />
            </div>
          )}

          <div className="mt-4 flex items-center gap-3 border-t border-[var(--line)] pt-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              Follow us
            </span>
            <SocialLinks variant="icons" />
          </div>

          <p className="mt-4 text-[11px] leading-4 text-[var(--muted)]">
            Vee is a virtual guide (AI-generated) and can&apos;t chat yet. Some
            links may earn us a commission.
          </p>
        </section>
      )}

      {showNudge && (
        <section
          aria-label="Vee recommends"
          className="w-[320px] max-w-[calc(100vw-2rem)] rounded-2xl border border-[var(--line)] bg-white p-4 shadow-xl"
        >
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <VeeAvatar size={26} />
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                Vee recommends
              </p>
            </div>

            <button
              type="button"
              onClick={dismissNudge}
              aria-label="Close recommendations"
              className="text-[var(--muted)] transition hover:text-[var(--ink)]"
            >
              <X size={16} />
            </button>
          </div>

          <Recommendations items={items} />
        </section>
      )}

      <button
        type="button"
        onClick={toggle}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close Vee" : "Ask Vee for picks"}
        className="group flex items-center gap-2 rounded-full bg-white p-1.5 pr-1.5 shadow-lg ring-1 ring-[var(--line)] transition hover:shadow-xl sm:pr-4"
      >
        <VeeAvatar size={52} />
        <span className="hidden text-[11px] font-semibold uppercase tracking-[0.13em] sm:inline">
          Ask Vee
        </span>
      </button>
    </div>
  );
}
