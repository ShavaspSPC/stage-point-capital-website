import type { Metadata } from "next";
import { Archivo, Poppins } from "next/font/google";
import { GoogleAnalytics } from "./components/GoogleAnalytics";
import { JsonLd } from "./components/JsonLd";
import { ORGANIZATION, SITE_URL, absoluteUrl } from "./lib/site";
import "./globals.css";

// Stands in for Acumin Pro, the Adobe face the live site uses for headings.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

// The live site's actual body face, at the weights it actually uses.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const DESCRIPTION =
  "Stage Point Capital, LLC is a private investment firm, founded by a New York-based single-family office in 2013, providing investments in commercial and residential real estate, management, and direct lending.";

export const metadata: Metadata = {
  // Resolves every relative URL below (and the file-based social image) to the
  // canonical www address.
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Stage Point Capital, LLC",
    template: "%s | Stage Point Capital",
  },
  description: DESCRIPTION,
  // "./" is the page's own path, so each page names itself canonical. That keeps
  // tracking parameters (?utm_source=...) from creating duplicate URLs, which
  // matters the day paid campaigns start sending tagged links.
  alternates: { canonical: "./" },
  // Deliberately no title or description here: Next fills the share card's from
  // each page's own title and description, so a shared /offering link says
  // "The Stage Point Master Note Offering", not the firm's generic name. The
  // image comes from app/opengraph-image.png.
  openGraph: {
    type: "website",
    siteName: "Stage Point Capital",
    locale: "en_US",
    url: "./",
  },
  twitter: { card: "summary_large_image" },
};

// Site-wide identity. Stating the alternate names outright is the cheap fix for
// people who search "stage point", "stagepoint" or "pointstage" and meet other
// companies instead.
const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: ORGANIZATION.name,
      alternateName: ORGANIZATION.alternateNames,
      url: SITE_URL,
      logo: absoluteUrl("/icon.png"),
      description: DESCRIPTION,
      foundingDate: ORGANIZATION.foundingYear,
      telephone: ORGANIZATION.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: ORGANIZATION.street,
        addressLocality: ORGANIZATION.city,
        addressRegion: ORGANIZATION.region,
        postalCode: ORGANIZATION.postalCode,
        addressCountry: "US",
      },
      sameAs: [ORGANIZATION.linkedIn],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Stage Point Capital",
      alternateName: ["Stage Point", "SPC"],
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${poppins.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-neutral-slate">
        <JsonLd data={ORGANIZATION_SCHEMA} />
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
