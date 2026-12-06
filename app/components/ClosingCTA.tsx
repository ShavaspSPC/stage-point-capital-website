import { ArrowRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal } from "./ScrollReveal";
import { BOOKING_URL } from "../lib/links";

export function ClosingCTA() {
  return (
    <section id="contact" className="bg-institutional-navy">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:py-28">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-[family-name:var(--font-display)] text-3xl leading-[1.15] font-medium text-white md:text-4xl">
            Let&apos;s talk about your allocation.
          </h2>
          <p className="mt-5 text-[1.0625rem] leading-relaxed text-white/75">
            Get the Private Placement Memorandum, or schedule a meeting with the team to walk
            through the note terms and the portfolio behind them.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
            <a
              href="/request-access"
              className="group inline-flex w-full items-center justify-center rounded-md bg-white px-6 py-4 text-center text-[15px] sm:whitespace-nowrap font-semibold text-institutional-navy btn-lift hover:bg-steel-teal-tint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-steel-teal sm:w-auto"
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
              className="group inline-flex w-full items-center justify-center rounded-md border-[1.5px] border-white/40 px-6 py-[14px] text-[15px] sm:whitespace-nowrap font-semibold text-white btn-lift hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-steel-teal sm:w-auto"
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

          <div className="mt-12 grid gap-6 border-t border-white/15 pt-8 text-left sm:grid-cols-2">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.08em] text-white/50 uppercase">Office</p>
              <p className="mt-1.5 text-[15px] text-white/85">
                12 East 49th St. #1808
                <br />
                New York, NY 10017
              </p>
            </div>
            <div>
              <p className="text-[13px] font-semibold tracking-[0.08em] text-white/50 uppercase">Contact</p>
              <p className="mt-1.5 text-[15px] text-white/85">
                (401) 227-5775
                <br />
                ir@stagepointcapital.com
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
