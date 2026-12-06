import Image from "next/image";
import Link from "next/link";

import { Reveal } from "@/components/effects/Reveal";
import { SocialLinks } from "@/components/social/SocialLinks";

/** "Meet Vee" band for the home page and the About page. */
export function MeetVee() {
  return (
    <section className="relative overflow-hidden border-y border-[var(--line)] bg-[var(--warm)]">
      <div className="container-shell grid items-center gap-10 py-14 sm:py-16 md:grid-cols-[1.2fr_0.8fr] md:gap-12">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Meet Vee
          </p>

          <h2 className="display-serif mt-3 text-3xl leading-tight sm:text-4xl lg:text-5xl">
            Hi, I&apos;m Vee. I find what&apos;s worth having.
          </h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8">
            I search for the best-rated products across beauty, home, fitness
            and style, then pick out the ones that are worth your time, so you
            don&apos;t have to sift through endless listings.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[var(--ink)] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.13em] text-white transition"
            >
              See Vee&apos;s picks
            </Link>

            <Link
              href="/articles"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[var(--ink)] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.13em] transition hover:bg-[var(--ink)] hover:text-white"
            >
              Read the latest
            </Link>
          </div>

          <div className="mt-7 flex items-center gap-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.17em] text-[var(--accent)]">
              Follow along
            </span>
            <SocialLinks variant="icons" />
          </div>

          <p className="mt-6 max-w-xl text-xs leading-5 text-[var(--muted)]">
            Vee is Venuvella&apos;s virtual guide (AI-generated). Some links on
            our site may earn us a commission at no extra cost to you.
          </p>
        </div>

        <Reveal direction="left" className="mx-auto md:mx-0 md:justify-self-end">
          <div className="relative h-[400px] w-[290px] sm:h-[460px] sm:w-[330px] md:h-[500px] md:w-[340px]">
            <div
              aria-hidden="true"
              className="bg-night absolute inset-x-3 bottom-0 top-10 rounded-t-[999px]"
            />

            <Image
              src="/vee/vee-standing.webp"
              alt="Vee, Venuvella’s virtual guide, welcoming you"
              fill
              sizes="(max-width: 640px) 290px, 340px"
              className="object-contain object-bottom"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
