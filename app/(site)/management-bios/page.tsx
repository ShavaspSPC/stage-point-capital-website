import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { JsonLd } from "../../components/JsonLd";
import { PageHeader } from "../../components/site/PageHeader";
import { ScrollReveal } from "../../components/ScrollReveal";
import { MANAGEMENT, bioExcerpt, initialsOf } from "../../lib/team";
import { SITE_URL, absoluteUrl } from "../../lib/site";

export const metadata: Metadata = {
  title: "Management Bios",
  description:
    "Biographies of the Stage Point Capital management team: Whitney Quillen, Sanjeev Khurana, Clayton Rice, Michael Shore, Shavasp Quillen, and James Karasyov.",
};

// The index of the team. Each person's full biography lives on their own page
// (/<slug>), which is where a search for their name should land. This page
// previews each one and links through, so the two never carry the same text and
// compete with each other in search.

const BREADCRUMBS = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Stage Point Capital", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Management Bios", item: absoluteUrl("/management-bios") },
  ],
};

export default function ManagementBiosPage() {
  return (
    <>
      <JsonLd data={BREADCRUMBS} />
      <PageHeader
        title="Management Bios"
        lede="The senior team responsible for originating, underwriting, and managing the firm's loan portfolio."
      />

      <section className="bg-neutral-white">
        <div className="mx-auto max-w-[1400px] px-6 py-16 lg:py-24">
          <ul className="flex flex-col divide-y divide-neutral-border">
            {MANAGEMENT.map((member, i) => (
              <li key={member.slug} className="py-12 first:pt-0 lg:py-16">
                <ScrollReveal delay={Math.min(i, 3) * 0.04}>
                  <article className="grid gap-8 md:grid-cols-[220px_1fr] md:gap-12 lg:gap-16">
                    <Link
                      href={`/${member.slug}`}
                      tabIndex={-1}
                      aria-hidden
                      className="block max-w-[220px]"
                    >
                      {member.photo ? (
                        <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-neutral-border">
                          <Image
                            src={member.photo}
                            alt=""
                            fill
                            sizes="220px"
                            className="object-cover"
                            style={{ objectPosition: member.photoPosition ?? "top" }}
                          />
                        </div>
                      ) : (
                        // No photograph on file. A branded initials tile keeps
                        // the roster visually even without inventing a face.
                        <div className="flex aspect-square w-full items-center justify-center rounded-lg border border-neutral-border bg-steel-teal-tint">
                          <span className="font-[family-name:var(--font-display)] text-[3rem] font-semibold tracking-[-0.02em] text-steel-teal-deep">
                            {initialsOf(member.name)}
                          </span>
                        </div>
                      )}
                    </Link>

                    <div>
                      <h2 className="font-[family-name:var(--font-display)] text-[1.5rem] leading-tight font-semibold tracking-[-0.015em] text-institutional-navy md:text-[1.875rem]">
                        <Link
                          href={`/${member.slug}`}
                          className="transition-colors duration-150 ease-out-soft hover:text-steel-teal-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-steel-teal"
                        >
                          {member.name}
                        </Link>
                      </h2>
                      <p className="mt-2 text-[15px] font-medium text-steel-teal-deep">
                        {member.title}
                      </p>
                      <p className="mt-6 max-w-[68ch] text-[15.5px] leading-relaxed text-neutral-slate">
                        {bioExcerpt(member, 260)}
                      </p>
                      <Link
                        href={`/${member.slug}`}
                        aria-label={`Read ${member.name}'s full biography`}
                        className="group mt-6 inline-flex items-center gap-2 text-[14px] font-semibold text-institutional-navy transition-colors duration-150 ease-out-soft hover:text-steel-teal-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-steel-teal"
                      >
                        Read full biography
                        <ArrowRightIcon
                          size={15}
                          weight="bold"
                          aria-hidden
                          className="transition-transform duration-150 ease-out-soft group-hover:translate-x-1"
                        />
                      </Link>
                    </div>
                  </article>
                </ScrollReveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
