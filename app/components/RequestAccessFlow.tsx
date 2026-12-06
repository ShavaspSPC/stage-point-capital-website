"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { trackLead } from "../lib/analytics";

// NOTE FOR COUNSEL: this is a single short form that releases the Private
// Placement Memorandum. It is NOT the Rule 506(c) verification step. It takes
// a self-certification only, and the $100,000 minimum investment is below the
// amounts ($200,000 natural persons, $1,000,000 entities) in the SEC staff's
// March 2025 letter on relying on a minimum investment. Verification before any
// sale therefore needs its own procedure. All wording below must be reviewed
// and approved.

const INVESTOR_TYPES = [
  "Individual",
  "Joint (spouse or partner)",
  "Entity (LLC, trust, etc.)",
  "Retirement account (IRA)",
];

const INVESTMENT_RANGES = [
  "$100,000 to $250,000",
  "$250,000 to $500,000",
  "$500,000 to $1,000,000",
  "$1,000,000 to $2,500,000",
  "$2,500,000 or more",
];

const PPM_HREF = "/documents/Stage-Point-Master-PPM.pdf";

type InvestorCategory = "individual" | "entity" | "ira";

function investorCategory(investorType: string): InvestorCategory {
  if (investorType === "Entity (LLC, trust, etc.)") return "entity";
  if (investorType === "Retirement account (IRA)") return "ira";
  return "individual";
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Handoff to SubscriptionFlow's pre-fill read (app/components/SubscriptionFlow.tsx).
// sessionStorage keeps this client-side and same-tab only — no PII in a URL,
// and it's read once and cleared so a later, unrelated /subscribe visit on a
// shared machine never inherits stale data.
const SUBSCRIBE_PREFILL_KEY = "spm-subscribe-prefill";

const inputClass =
  "w-full rounded-md border-[1.5px] border-neutral-border bg-neutral-white px-4 py-3 text-[15px] text-neutral-ink transition-colors duration-150 ease-out-soft placeholder:text-neutral-mist focus:border-institutional-navy focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-steel-teal";

const labelClass = "block text-[13px] font-semibold text-neutral-slate";

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  investorType: string;
  investmentRange: string;
  accreditedAcknowledged: boolean;
  noOfferAcknowledged: boolean;
};

const INITIAL: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  investorType: "",
  investmentRange: "",
  accreditedAcknowledged: false,
  noOfferAcknowledged: false,
};

function downloadMemorandum() {
  const link = document.createElement("a");
  link.href = PPM_HREF;
  link.download = "";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export function RequestAccessFlow() {
  const reduce = useReducedMotion();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState<FormState>(INITIAL);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const successRef = useRef<HTMLHeadingElement>(null);

  // Move focus to the confirmation for screen-reader and keyboard users.
  useEffect(() => {
    if (sent) successRef.current?.focus();
  }, [sent]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validate(): string | null {
    if (!form.firstName.trim() || !form.lastName.trim()) return "Please enter your first and last name.";
    if (!EMAIL_RE.test(form.email.trim())) return "Please enter a valid email address.";
    if (!form.investorType) return "Please select an investor type.";
    if (!form.investmentRange) return "Please select an intended investment amount.";
    if (!form.accreditedAcknowledged) return "Please confirm that you are an accredited investor.";
    if (!form.noOfferAcknowledged) return "Please acknowledge the information-only notice.";
    return null;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/request-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        setError(data?.error ?? "Something went wrong. Please try again.");
        return;
      }
      try {
        sessionStorage.setItem(
          SUBSCRIBE_PREFILL_KEY,
          JSON.stringify({
            investorKind: investorCategory(form.investorType),
            lenderName: `${form.firstName.trim()} ${form.lastName.trim()}`.trim(),
            lenderEmail: form.email.trim(),
            lenderPhone: form.phone.trim() || undefined,
          }),
        );
      } catch {
        // Pre-fill is a convenience only; never block submission on it.
      }
      trackLead("request_access");
      setSent(true);
      downloadMemorandum();
    } catch {
      setError("We could not reach the server. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const transition = reduce
    ? { duration: 0 }
    : { duration: 0.24, ease: [0.16, 1, 0.3, 1] as const };
  const variants = reduce
    ? {}
    : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 } };

  return (
    <div
      className={
        sent
          ? "mx-auto w-full max-w-xl"
          : "mx-auto w-full max-w-5xl lg:grid lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:items-start lg:gap-16"
      }
    >
      {/* Side by side on a laptop so the whole form shows on page load. */}
      {!sent && (
        <div className="mb-8 lg:mb-0 lg:pt-2">
          <p className="text-[13px] font-semibold tracking-[0.08em] text-steel-teal-deep uppercase">
            Stage Point Master, LLC
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl leading-[1.15] font-medium text-institutional-navy md:text-4xl">
            Submit form to receive the Private Placement Memorandum.
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-neutral-slate">
            Available to accredited investors. The memorandum downloads as soon as you submit.
          </p>
        </div>
      )}

      <div className="rounded-lg border border-neutral-border bg-neutral-white p-6 sm:p-7">
        {!sent ? (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="firstName" className={labelClass}>First name</label>
                <input id="firstName" className={inputClass} value={form.firstName}
                  onChange={(e) => update("firstName", e.target.value)} autoComplete="given-name" />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="lastName" className={labelClass}>Last name</label>
                <input id="lastName" className={inputClass} value={form.lastName}
                  onChange={(e) => update("lastName", e.target.value)} autoComplete="family-name" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="email" className={labelClass}>Email</label>
                <input id="email" type="email" className={inputClass} value={form.email}
                  onChange={(e) => update("email", e.target.value)} autoComplete="email" />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="phone" className={labelClass}>
                  Phone <span className="font-normal text-neutral-mist">(optional)</span>
                </label>
                <input id="phone" type="tel" className={inputClass} value={form.phone}
                  onChange={(e) => update("phone", e.target.value)} autoComplete="tel" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="investorType" className={labelClass}>Investor type</label>
                <select id="investorType" className={inputClass} value={form.investorType}
                  onChange={(e) => update("investorType", e.target.value)}>
                  <option value="" disabled>Select one</option>
                  {INVESTOR_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="investmentRange" className={labelClass}>Intended investment</label>
                <select id="investmentRange" className={inputClass} value={form.investmentRange}
                  onChange={(e) => update("investmentRange", e.target.value)}>
                  <option value="" disabled>Select a range</option>
                  {INVESTMENT_RANGES.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
            </div>

            <div className="space-y-3 border-t border-neutral-border pt-4">
              <label className="flex cursor-pointer gap-3 text-[13px] leading-relaxed text-neutral-slate">
                <input type="checkbox" checked={form.accreditedAcknowledged}
                  onChange={(e) => update("accreditedAcknowledged", e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-institutional-navy" />
                <span>I am an accredited investor as defined in Rule 501(a) of Regulation D. I understand Stage Point will verify this, by reviewing supporting documentation or a third-party confirmation, before accepting any subscription.</span>
              </label>
              <label className="flex cursor-pointer gap-3 text-[13px] leading-relaxed text-neutral-slate">
                <input type="checkbox" checked={form.noOfferAcknowledged}
                  onChange={(e) => update("noOfferAcknowledged", e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-institutional-navy" />
                <span>I understand this is a request for information only. It is not an offer to sell or a solicitation to buy securities. Any offer is made only through the Private Placement Memorandum and subscription documents.</span>
              </label>
            </div>

            {error && <p className="text-[13px] text-red-600" role="alert">{error}</p>}

            <div className="flex items-center justify-between pt-1">
              <Link href="/offering" className="group inline-flex items-center gap-2 rounded-md text-[14px] font-semibold text-neutral-slate transition-colors hover:text-institutional-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-steel-teal">
                <ArrowLeftIcon size={14} weight="bold" aria-hidden className="transition-transform duration-150 ease-out-soft group-hover:-translate-x-1" />
                Back to overview
              </Link>
              <button type="submit" disabled={submitting}
                className="group inline-flex items-center rounded-md bg-institutional-navy px-7 py-3 text-[15px] font-semibold text-white btn-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-steel-teal disabled:cursor-not-allowed disabled:opacity-60">
                {submitting ? "Submitting..." : "Submit"}
                {!submitting && <ArrowRightIcon size={16} weight="bold" aria-hidden className="ml-2.5 transition-transform duration-150 ease-out-soft group-hover:translate-x-1" />}
              </button>
            </div>
          </form>
        ) : (
          <motion.div key="success" {...variants} transition={transition} className="py-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-steel-teal-tint">
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="#002060" strokeWidth="2" aria-hidden>
                <path d="M6 13.5l4.5 4.5L20 8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h1 ref={successRef} tabIndex={-1}
              className="mt-6 font-[family-name:var(--font-display)] text-3xl leading-[1.15] font-medium text-institutional-navy outline-none">
              Your Private Placement Memorandum is ready.
            </h1>
            <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-neutral-slate">
              Thank you. Your download should have started; if it did not, use the button
              below. Continue to subscribe when you&apos;re ready. A member of the Stage Point
              team may also follow up directly. You can reach us at{" "}
              <a href="mailto:ir@stagepointcapital.com" className="font-semibold text-institutional-navy underline">
                ir@stagepointcapital.com
              </a>{" "}
              or (401) 227-5775.
            </p>

            <div className="mx-auto mt-8 flex max-w-sm flex-col gap-3 sm:flex-row sm:justify-center">
              <a href={PPM_HREF} download
                className="group inline-flex items-center justify-center gap-2 rounded-md bg-institutional-navy px-7 py-3 text-[15px] font-semibold text-white btn-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-steel-teal">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden className="transition-transform duration-150 ease-out-soft group-hover:translate-y-0.5">
                  <path d="M8 1.5v9M4.5 7l3.5 3.5L11.5 7M2 13.5h12" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Download the memorandum
              </a>
              <Link href="/subscribe"
                className="group inline-flex items-center justify-center rounded-md border-[1.5px] border-institutional-navy px-7 py-3 text-[15px] font-semibold text-institutional-navy btn-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-steel-teal">
                Continue to subscribe
                <ArrowRightIcon size={16} weight="bold" aria-hidden className="ml-2.5 transition-transform duration-150 ease-out-soft group-hover:translate-x-1" />
              </Link>
            </div>

            <Link href="/offering"
              className="mt-6 inline-block text-[14px] font-semibold text-neutral-slate transition-colors hover:text-institutional-navy">
              Return to overview
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
