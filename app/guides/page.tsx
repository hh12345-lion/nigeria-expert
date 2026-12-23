import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { CardGrid } from "@/components/ui/CardGrid";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { createMetadata } from "@/lib/metadata";
import { guides } from "@/data/guides";

/** Pages that took over from the guides merged on 23 Dec 2026. */
const topicGuides = [
  {
    title: "Nigeria CPINs: the current Home Office country notes",
    description: "The seven current notes, what each says on risk, protection and relocation, and what changed recently.",
    href: "/cpin-country-guidance",
  },
  {
    title: "LGBTQ+ asylum claims from Nigeria",
    description: "The criminal law, how it is enforced, the HJ (Iran) approach and the June 2025 Home Office note.",
    href: "/asylum-profiles/lgbtq-asylum-nigeria",
  },
  {
    title: "IPOB and Biafra asylum claims",
    description: "Who the Home Office accepts is at risk, how activity in the UK is treated, and what a report should cover.",
    href: "/asylum-profiles/ipob-biafra",
  },
  {
    title: "FGM asylum claims from Nigeria",
    description: "Rates by region and ethnic group, the law in each state, and claims about a daughter at risk.",
    href: "/asylum-profiles/fgm-gbv",
  },
  {
    title: "Trafficking and juju asylum claims",
    description: "How juju oaths work, the October 2026 Home Office note and the country guidance case of HD.",
    href: "/asylum-profiles/trafficking-juju",
  },
];

export const metadata = createMetadata({
  title: "Nigeria Asylum Solicitor Guides | Expert Evidence Resources",
  description:
    "Guides for solicitors on current Nigeria CPINs, LGBTQ+, IPOB, FGM and trafficking claims, and how to instruct a Nigeria country expert.",
  path: "/guides",
});

export default function GuidesPage() {
  const crumbs = [{ label: "Home", href: "/" }, { label: "Guides" }];

  return (
    <>
      <PageJsonLd breadcrumbs={crumbs} path="/guides" />
      <PageShell
        title="Solicitor Guides: Nigeria Expert Evidence"
        subtitle="Practical guides for immigration solicitors instructing Nigeria country expert witnesses."
        breadcrumbs={crumbs}
      >
        {/* Replaced 23 Dec 2026:
        <p className="mb-8 text-mute leading-relaxed">
          These guides cover current Nigeria CPINs, profile-specific expert evidence requirements, and the instruction
          process for Legal Aid and privately funded cases. All guides align with Immigration Tribunal Practice
          Direction paragraph 10 and the Adam Pipe October 2025 guide.
        </p>
        */}
        <p className="mb-8 text-mute leading-relaxed">
          These guides cover the current Home Office notes on Nigeria, the evidence that different types of claim need,
          and how to instruct an expert for a Legal Aid or privately funded case.
        </p>
        <CardGrid
          items={[
            topicGuides[0],
            ...guides.map((g) => ({
              title: g.h1,
              description: g.metaDescription,
              href: `/guides/${g.slug}`,
            })),
            ...topicGuides.slice(1),
          ]}
        />
        {/* Replaced 23 Dec 2026:
        <p className="mt-8 text-mute">
          For a comprehensive CPIN overview, see our 
          
            Nigeria CPIN & Country Guidance pillar page
          
          .
        </p>
        */}
        <p className="mt-8 text-mute">
          For state protection, relocation, Boko Haram and political claims, see{" "}
          <Link href="/asylum-profiles" className="font-semibold text-hibiscus hover:underline">
            all asylum profiles
          </Link>
          .
        </p>
      </PageShell>
    </>
  );
}
