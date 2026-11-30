// The one place the site's public address is written down.
//
// `www` is canonical: it is the address the Squarespace site used, so every
// indexed URL keeps its exact form across the move, and the bare domain
// redirects to it (configured in Vercel's Domains settings). If that ever flips
// to the bare domain, this is the only line to change.
export const SITE_URL = "https://www.stagepointcapital.com";

/** Absolute URL for a site path such as "/offering". "/" is the bare origin. */
export function absoluteUrl(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

// Facts the structured data repeats. They mirror the contact page and footer
// (see OFFICE in components/site/siteNavigation.ts); change them together.
export const ORGANIZATION = {
  name: "Stage Point Capital, LLC",
  // "Stage Point" and "stagepoint" are what people actually type, and they
  // collide with unrelated companies, so the alternate names are stated outright.
  alternateNames: ["Stage Point Capital", "SPC", "Stage Point"],
  foundingYear: "2013",
  phone: "+1-401-227-5775",
  street: "12 East 49th St. #1808",
  city: "New York",
  region: "NY",
  postalCode: "10017",
  linkedIn: "https://www.linkedin.com/company/stage-point-capital",
};
