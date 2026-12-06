import Image from "next/image";
import Link from "next/link";

import { SocialLinks } from "@/components/social/SocialLinks";

/** Closing note from Vee at the end of an article. */
export function VeeSays() {
  return (
    <aside className="theme-night bg-night mt-16 overflow-hidden rounded-3xl">
      <div className="grid items-end sm:grid-cols-[1fr_auto]">
        <div className="p-7 sm:p-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Vee says
          </p>

          <p className="display-serif mt-3 text-2xl leading-snug sm:text-3xl">
            Found something you love? I share my latest top-rated finds by
            email.
          </p>

          <Link
            href="/#newsletter"
            className="mt-6 inline-flex min-h-[46px] items-center justify-center rounded-full bg-[var(--amber)] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.13em] !text-[#070c29] transition hover:brightness-110"
          >
            Get Vee&apos;s latest picks
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              Follow us
            </span>
            <SocialLinks variant="icons" />
          </div>

          <p className="mt-5 text-xs leading-5 text-[var(--muted)]">
            Vee is Venuvella&apos;s virtual guide (AI-generated).
          </p>
        </div>

        <div className="relative mx-auto h-60 w-56 sm:mx-0 sm:h-72 sm:w-64">
          <Image
            src="/vee/vee-bust.webp"
            alt="Vee, Venuvella’s virtual guide"
            fill
            sizes="256px"
            className="object-contain object-bottom"
          />
        </div>
      </div>
    </aside>
  );
}
