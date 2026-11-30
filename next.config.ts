import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The live Squarespace site carries collision suffixes on two slugs that
      // mean nothing to a reader. The clean paths are canonical here; these
      // keep every existing inbound link and search result working.
      { source: "/stagepointfund-1", destination: "/stage-point-fund", permanent: true },
      { source: "/stagepointmaster-1", destination: "/stage-point-master", permanent: true },

      // The management biographies (/whitney-quillen, /sanjeev-khurana and so
      // on) are real pages again, at the same addresses as on the live site, so
      // they need no redirect. They briefly redirected to a #fragment on
      // /management-bios, which search engines ignore; Google's data showed
      // those pages were the site's second-largest source of visits.
      // James Morgan is no longer with the firm's published roster. The old bio
      // URL still redirects to the team page so inbound links land somewhere
      // sensible rather than on a 404.
      { source: "/james-morgan", destination: "/management-bios", permanent: true },

      // The rest of the Squarespace site's public URLs (its sitemap lists them),
      // so nothing that is linked or indexed becomes a 404 when the domain
      // moves here.
      { source: "/home", destination: "/", permanent: true },
      // The offering page launched at /invest and was renamed to /offering a week
      // later, so anything that linked to or indexed the first address follows.
      { source: "/invest", destination: "/offering", permanent: true },
      // Both are the note-offering pitch, which is now the /offering page.
      { source: "/value-proposition", destination: "/offering", permanent: true },
      { source: "/landing-page", destination: "/offering", permanent: true },
      { source: "/apply-for-access", destination: "/request-access", permanent: true },
      // Scheduling lives on the contact page.
      { source: "/calendly", destination: "/contact", permanent: true },
      // A duplicate of the contact page that Squarespace created ("-1" is its
      // collision suffix). Google still crawls it and was reporting a 404.
      { source: "/contact-us-1", destination: "/contact", permanent: true },
      // Near-empty shells on the old site (a member-area placeholder).
      { source: "/member-site-homepage-2", destination: "/", permanent: true },
      { source: "/member-site-homepage-2-1", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
