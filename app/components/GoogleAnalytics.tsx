"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

// Loads the Google tag (GA4 and, if listed, Google Ads) on public pages only.
//
// It renders nothing until NEXT_PUBLIC_GOOGLE_TAG_IDS is set in the project's
// environment, e.g. "G-XXXXXXXXXX" or "G-XXXXXXXXXX,AW-1234567890". The IDs are
// public identifiers (they appear in every page's source), so they are safe in a
// NEXT_PUBLIC_ variable. Staff traffic on /admin is left out so it cannot
// inflate the numbers a campaign is judged on.

const TAG_IDS = (process.env.NEXT_PUBLIC_GOOGLE_TAG_IDS ?? "")
  .split(",")
  .map((id) => id.trim())
  .filter((id) => /^(G|AW)-[A-Z0-9]+$/i.test(id));

export function GoogleAnalytics() {
  const pathname = usePathname();
  if (TAG_IDS.length === 0) return null;
  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${TAG_IDS[0]}`}
        strategy="afterInteractive"
      />
      <Script id="google-tag" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
${TAG_IDS.map((id) => `gtag('config', '${id}');`).join("\n")}`}
      </Script>
    </>
  );
}
