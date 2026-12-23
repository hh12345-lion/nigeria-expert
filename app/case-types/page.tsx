import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { CardGrid } from "@/components/ui/CardGrid";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { createMetadata } from "@/lib/metadata";
import { caseTypes } from "@/data/case-types";

export const metadata = createMetadata({
  title: "Nigeria Asylum Case Types | Country Expert Reports",
  description:
    "Nigeria country expert evidence for First-tier Tribunal asylum appeals, Upper Tribunal proceedings, deportation and removal cases, and fresh claims.",
  path: "/case-types",
});

export default function CaseTypesPage() {
  const crumbs = [{ label: "Home", href: "/" }, { label: "Case Types" }];

  return (
    <>
      <PageJsonLd breadcrumbs={crumbs} path="/case-types" />
      <PageShell
        title="Nigeria Asylum Case Types"
        subtitle="Expert witness evidence for all major immigration tribunal proceedings involving Nigerian nationals."
        breadcrumbs={crumbs}
      >
        {/* Replaced 23 Dec 2026:
        <p className="mb-8 text-mute leading-relaxed">
          NigeriaExpert provides qualified country expert witnesses for First-tier Tribunal appeals, Upper Tribunal
          proceedings, LGBTQ+ and FGM claims, trafficking and NRM cases, IPOB/Biafra asylum, deportation and removal,
          and fresh claims with updated CPIN evidence.
        </p>
        */}
        <p className="mb-8 text-mute leading-relaxed">
          These pages cover the stage a case has reached: a first appeal, the Upper Tribunal, deportation or removal, or
          a fresh claim. For the subject of the claim, such as sexual orientation, IPOB, FGM or trafficking, see the
          asylum profiles.
        </p>
        <CardGrid
          items={caseTypes.map((c) => ({
            title: c.title,
            description: c.content[0].slice(0, 140) + "...",
            href: `/case-types/${c.slug}`,
          }))}
        />
        <p className="mt-8 text-mute">
          See also our{" "}
          <Link href="/asylum-profiles" className="font-semibold text-hibiscus hover:underline">
            asylum profiles hub
          </Link>{" "}
          for profile-specific expert evidence pages.
        </p>
      </PageShell>
    </>
  );
}
