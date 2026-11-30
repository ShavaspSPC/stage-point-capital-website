import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { JsonLd } from "../../components/JsonLd";
import { PageHeader } from "../../components/site/PageHeader";
import { ScrollReveal } from "../../components/ScrollReveal";
import { MANAGEMENT, findMember, initialsOf } from "../../lib/team";
import { ORGANIZATION, SITE_URL, absoluteUrl } from "../../lib/site";

// One page per member of the management team, at the same address each
// biography had on the Squarespace site (/sanjeev-khurana, not
// /team/sanjeev-khurana). People search for these names directly, and
// Search Console showed those pages were the site's second-largest source of
// visits: folding them into one page behind a #fragment would have discarded
// that, because search engines ignore the fragment.
//
// dynamicParams is off so only the slugs in the roster exist; any other
// single-segment path is an ordinary 404, and the static pages (/about,
// /contact and so on) always win over this route.

export const dynamicParams = false;

export function generateStaticParams() {
  return MANAGEMENT.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = findMember(slug);
  if (!member) return {};
  return {
    title: member.name,
    // A fixed line rather than a slice of the bio: biographies open with long
    // sentences that a length cut would leave ending mid-thought.
    description: `Biography of ${member.name}, ${member.title} at Stage Point Capital: background, experience and education.`,
  };
}

export default async function MemberPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const member = findMember(slug);
  if (!member) notFound();

  const others = MANAGEMENT.filter((m) => m.slug !== member.slug);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": absoluteUrl(`/${member.slug}`) + "#person",
        name: member.name,
        jobTitle: member.title,
        description: member.bio[0],
        url: absoluteUrl(`/${member.slug}`),
        ...(member.photo ? { image: absoluteUrl(member.photo) } : {}),
        worksFor: { "@id": `${SITE_URL}/#organization`, "@type": "Organization", name: ORGANIZATION.name },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Stage Point Capital", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Management Bios", item: absoluteUrl("/management-bios") },
          { "@type": "ListItem", position: 3, name: member.name, item: absoluteUrl(`/${member.slug}`) },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <PageHeader title={member.name} lede={member.title}>
        <Link
          href="/management-bios"
          className="group mt-8 inline-flex items-center gap-2 text-[14px] font-semibold text-institutional-navy transition-colors duration-150 ease-out-soft hover:text-steel-teal-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-steel-teal"
        >
          <ArrowLeftIcon
            size={15}
            weight="bold"
            aria-hidden
            className="transition-transform duration-150 ease-out-soft group-hover:-translate-x-1"
          />
          All management bios
        </Link>
      </PageHeader>

      <section className="bg-neutral-white">
        <div className="mx-auto max-w-[1400px] px-6 py-16 lg:py-24">
          <ScrollReveal>
            <article className="grid gap-8 md:grid-cols-[260px_1fr] md:gap-12 lg:gap-16">
              <div>
                {member.photo ? (
                  <div className="relative aspect-square w-full max-w-[260px] overflow-hidden rounded-lg border border-neutral-border">
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      priority
                      sizes="260px"
                      className="object-cover"
                      style={{ objectPosition: member.photoPosition ?? "top" }}
                    />
                  </div>
                ) : (
                  <div
                    aria-hidden
                    className="flex aspect-square w-full max-w-[260px] items-center justify-center rounded-lg border border-neutral-border bg-steel-teal-tint"
                  >
                    <span className="font-[family-name:var(--font-display)] text-[3rem] font-semibold tracking-[-0.02em] text-steel-teal-deep">
                      {initialsOf(member.name)}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-5">
                {member.bio.map((para, p) => (
                  <p
                    key={p}
                    className="max-w-[68ch] text-[16px] leading-relaxed text-neutral-slate"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </article>
          </ScrollReveal>
        </div>
      </section>

      <section className="border-t border-neutral-border bg-neutral-paper">
        <div className="mx-auto max-w-[1400px] px-6 py-16 lg:py-20">
          <h2 className="font-[family-name:var(--font-display)] text-[1.5rem] leading-tight font-semibold tracking-[-0.015em] text-institutional-navy">
            The rest of the team
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((m) => (
              <li key={m.slug}>
                <Link
                  href={`/${m.slug}`}
                  className="group flex h-full flex-col rounded-lg border border-neutral-border bg-neutral-white p-6 transition-[border-color,box-shadow] duration-200 ease-out-soft hover:border-steel-teal hover:shadow-card-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-steel-teal"
                >
                  <span className="flex items-center justify-between gap-2 text-[16px] font-semibold text-institutional-navy">
                    {m.name}
                    <ArrowRightIcon
                      size={15}
                      weight="bold"
                      aria-hidden
                      className="shrink-0 text-steel-teal-deep transition-transform duration-150 ease-out-soft group-hover:translate-x-1"
                    />
                  </span>
                  <span className="mt-1 text-[13px] leading-snug text-neutral-mist">
                    {m.shortTitle}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
