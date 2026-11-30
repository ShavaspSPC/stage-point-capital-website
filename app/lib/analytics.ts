// Conversion events for Google Analytics 4 and Google Ads.
//
// The tag itself is loaded by components/GoogleAnalytics.tsx, and only when
// NEXT_PUBLIC_GOOGLE_TAG_IDS is set. Until it is, every call here is a no-op,
// so forms never depend on analytics being present.

type GtagFn = (...args: unknown[]) => void;

/**
 * The form names double as the event's `form` parameter, so GA4 can report
 * each conversion separately:
 *   request_access   - asked for the offering memorandum (the main lead)
 *   subscribe        - completed the subscription details
 *   borrower_inquiry - borrower loan enquiry (a different audience entirely)
 */
export type ConversionForm = "request_access" | "subscribe" | "borrower_inquiry";

export function trackLead(form: ConversionForm): void {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: GtagFn }).gtag;
  if (typeof gtag !== "function") return;
  // `generate_lead` is GA4's recommended event for a submitted enquiry, and it
  // can be marked a key event (and imported into Google Ads) without code.
  gtag("event", "generate_lead", { form });
}
