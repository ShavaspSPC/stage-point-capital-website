// Conversion events for Google Analytics 4 and Google Ads.
//
// The tag itself is loaded by components/GoogleAnalytics.tsx, and only when
// NEXT_PUBLIC_GOOGLE_TAG_IDS is set. Until it is, every call here is a no-op,
// so forms never depend on analytics being present.

type GtagFn = (...args: unknown[]) => void;

// One event name per kind of conversion, on purpose. A key event is counted by
// name, so if the borrower form shared the investor event, an ad campaign
// optimizing for the investor conversion would be rewarded for borrower
// enquiries, which are a different audience entirely.
//
//   request_access   -> generate_lead          the memorandum request: THE investor
//                                               lead, and the event to star as a key
//                                               event and import into Google Ads
//   subscribe        -> subscription_submitted a later step for a person who already
//                                               requested access; track it, but keep
//                                               it out of the lead count
//   borrower_inquiry -> borrower_inquiry       loan enquiries from borrowers
const EVENT_NAME = {
  request_access: "generate_lead",
  subscribe: "subscription_submitted",
  borrower_inquiry: "borrower_inquiry",
} as const;

export type ConversionForm = keyof typeof EVENT_NAME;

export function trackLead(form: ConversionForm): void {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: GtagFn }).gtag;
  if (typeof gtag !== "function") return;
  // `form` stays on every event so reports can still be split by form.
  gtag("event", EVENT_NAME[form], { form });
}
