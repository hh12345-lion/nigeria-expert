import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { CardGrid } from "@/components/ui/CardGrid";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { JsonLd } from "@/components/ui/JsonLd";
import { createMetadata } from "@/lib/metadata";
import { servicesPageGraph } from "@/lib/schema";
import { reportListings } from "@/data/services";

export const metadata = createMetadata({
  title: "Nigeria Expert Witness Services | Asylum & Immigration Tribunals",
  description:
    "Nigeria expert witness services: country condition reports, LGBTQ+ asylum, IPOB/Biafra, FGM, trafficking, CPIN challenge, internal relocation, and oral evidence.",
  path: "/services",
});

export default function ServicesPage() {
  const crumbs = [{ label: "Home", href: "/" }, { label: "Services" }];

  return (
    <>
      <PageJsonLd breadcrumbs={crumbs} path="/services" />
      <JsonLd
        data={servicesPageGraph(
          reportListings.map((s) => ({ id: s.id, name: s.title, description: s.description, href: s.href }))
        )}
      />
      <PageShell
        title="Nigeria Expert Witness Services"
        subtitle="Country reports that follow the tribunal's Practice Direction, for all the main types of Nigerian asylum claim."
        breadcrumbs={crumbs}
      >
        <p className="mb-8 text-mute leading-relaxed">
          NigeriaExpert provides eight specialist expert witness services for immigration solicitors, law firms, and
          Legal Aid practitioners. All reports are prepared by qualified Nigeria country experts with current CPIN
          knowledge and field research experience.
        </p>
        <CardGrid
          items={reportListings.map((s) => ({
            title: s.title,
            description: s.description,
            href: s.href,
          }))}
        />
        <p className="mt-8 text-mute">
          Questions about requesting a report? See{" "}
          <Link href="/how-to-instruct" className="font-semibold text-hibiscus hover:underline">
            how it works
          </Link>{" "}
          or{" "}
          <Link href="/#enquire" className="font-semibold text-hibiscus hover:underline">
            request a report
          </Link>
          .
        </p>
      </PageShell>
    </>
  );
}
