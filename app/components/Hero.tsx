import Image from "next/image";
import { ArrowRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal } from "./ScrollReveal";
import { BOOKING_URL } from "../lib/links";
import { YIELD_HIGH, YIELD_LOW } from "../lib/rates";

// Facts the rest of the page already states (the track record and protection
// sections), repeated here so the first screen carries evidence as well as an
// offer. Nothing new is claimed.
const HERO_PROOF = ["Lending since 2013", "$205M+ originated", "First-lien secured"];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-neutral-white">
      {/* On a laptop the whole hero, image included, has to sit above the fold:
          the photo is sized from the viewport height (less the site header and
          section rail) rather than from its own aspect ratio, and the vertical
          padding is kept small so there is no dead space above the heading. */}
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 pt-10 pb-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:pt-8 lg:pb-14">
        <ScrollReveal>
          <p className="text-[13px] font-semibold tracking-[0.08em] text-steel-teal-deep uppercase">
            Stage Point Master, LLC
          </p>
          <h1 className="mt-3 max-w-xl font-[family-name:var(--font-display)] text-[2.25rem] leading-[1.08] font-medium text-institutional-navy md:text-[2.75rem] lg:text-[2.75rem]">
            A high-yield secured promissory note offering.
          </h1>

          {/* The rate is the payoff of the page, so it is the largest thing on
              the screen and sits on its own tinted panel: size and isolation
              are what make one element stand out from its neighbours. The
              label above names it, and the line below says what the range
              spans, so the number is never read without its context. */}
          <div className="mt-6 max-w-xl rounded-lg bg-navy-tint px-6 py-4">
            <p className="text-[12px] font-semibold tracking-[0.08em] text-steel-teal-deep uppercase">
              Annual yield
            </p>
            <p className="mt-1 font-[family-name:var(--font-sans)] text-[2.5rem] leading-none font-bold tracking-tight whitespace-nowrap tabular-nums text-institutional-navy sm:text-[3.5rem] lg:text-[4.5rem]">
              {YIELD_LOW}
              <span className="mx-[0.3em] align-middle text-[0.34em] font-semibold tracking-normal text-neutral-mist uppercase">
                to
              </span>
              {YIELD_HIGH}
            </p>
            <p className="mt-2 text-[14px] leading-snug text-neutral-slate">
              Fixed rate by note term, across eight terms from 3 to 60 months.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="/request-access"
              className="group inline-flex items-center justify-center rounded-md bg-institutional-navy px-6 py-4 text-center text-[15px] sm:whitespace-nowrap font-semibold text-white btn-lift hover:bg-navy-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-steel-teal"
            >
              Get the Private Placement Memorandum
              <ArrowRightIcon
                size={16}
                weight="bold"
                aria-hidden
                className="ml-2.5 hidden shrink-0 transition-transform duration-150 ease-out-soft group-hover:translate-x-1 sm:block"
              />
            </a>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center rounded-md border-[1.5px] border-institutional-navy px-6 py-[14px] text-[15px] sm:whitespace-nowrap font-semibold text-institutional-navy btn-lift hover:bg-navy-tint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-steel-teal"
            >
              Schedule a Meeting
              <ArrowUpRightIcon
                size={16}
                weight="bold"
                aria-hidden
                className="ml-2.5 shrink-0 transition-transform duration-150 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          {/* Reassurance sits directly under the buttons, where the hesitation
              happens: what the form costs the visitor, and who the offering is
              for. Proof follows, since a stranger asked to act wants to know
              the firm is real before they do. */}
          <p className="mt-3 text-[13px] text-neutral-mist">
            Short form, instant download. For accredited and qualified investors.
          </p>

          <ul className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-neutral-slate">
            {HERO_PROOF.map((item, i) => (
              <li key={item} className="flex items-center gap-3">
                {i > 0 && (
                  <span aria-hidden className="text-neutral-border">
                    &bull;
                  </span>
                )}
                <span className="font-semibold text-institutional-navy">{item}</span>
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal delay={0.08} className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-neutral-border lg:aspect-auto lg:h-[min(34rem,calc(100svh-17rem))]">
            <Image
              src="/images/hero-renovation.jpg"
              alt="A single-family renovation project financed by a Stage Point Fund first-lien loan"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-4 -left-4 hidden max-w-[220px] rounded-lg border border-neutral-border bg-neutral-white p-5 shadow-[0_8px_24px_rgba(0,32,96,0.08)] sm:block">
            <p className="text-[13px] font-semibold tracking-[0.06em] text-neutral-mist uppercase">
              First-lien collateral
            </p>
            <p className="mt-1 text-sm text-neutral-slate">
              Every note is backed by real, income-producing renovation projects.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
