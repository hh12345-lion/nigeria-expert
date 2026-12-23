import { notFound } from "next/navigation";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { FAQSection } from "@/components/ui/FAQSection";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { createMetadata } from "@/lib/metadata";
import { asylumProfiles, getAsylumProfile } from "@/data/asylum-profiles";
import { getProfileRelatedLinks } from "@/data/related-links";
import { getCaseType } from "@/data/case-types";
import { ProfileGeoContent } from "@/components/profiles/ProfileGeoContent";
import { getProfileGeoContent } from "@/data/profile-geo";
import { getCpin } from "@/data/cpin-data";

export function generateStaticParams() {
  return asylumProfiles.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const profile = getAsylumProfile(slug);
  if (!profile) return {};
  return createMetadata({
    title: profile.metaTitle,
    description: profile.metaDescription,
    path: `/asylum-profiles/${slug}`,
  });
}

export default async function AsylumProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const profile = getAsylumProfile(slug);
  if (!profile) notFound();
  const note = getCpin(profile.cpinId);

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Asylum Profiles", href: "/asylum-profiles" },
    { label: profile.title },
  ];

  return (
    <>
      <PageJsonLd breadcrumbs={crumbs} faqs={profile.faqs} path={`/asylum-profiles/${slug}`} />
      <PageShell title={profile.h1} breadcrumbs={crumbs}>
        {profile.content.map((p, i) => (
          <p key={i} className="mb-4 text-mute leading-relaxed">
            {p}
          </p>
        ))}

        {note && (
          <p className="mb-4 border-l-2 border-hibiscus pl-4 text-sm leading-relaxed text-mute">
            Current Home Office note: version {note.version}, {note.versionDate}.{" "}
            <a
              href={note.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-hibiscus hover:underline"
            >
              Read it on GOV.UK
            </a>{" "}
            or{" "}
            <Link href="/cpin-country-guidance" className="font-semibold text-hibiscus hover:underline">
              compare all current Nigeria CPINs
            </Link>
            .
          </p>
        )}

        <ProfileGeoContent blocks={getProfileGeoContent(slug)} />

        {profile.sections?.map((s) => (
          <section key={s.heading} className="mt-8">
            <h2 className="text-xl font-bold text-ink">{s.heading}</h2>
            {s.content.map((p, i) => (
              <p key={i} className="mt-4 text-mute leading-relaxed">
                {p}
              </p>
            ))}
            {s.bullets && (
              <ul className="mt-4 list-disc space-y-2 pl-6 text-mute leading-relaxed">
                {s.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <h2 className="mt-8 text-xl font-bold text-ink">Related Case Types</h2>
        <ul className="mt-4 space-y-2">
          {profile.relatedCaseTypes.map((s) => {
            const ct = getCaseType(s);
            return (
              <li key={s}>
                <Link href={`/case-types/${s}`} className="text-hibiscus hover:underline">
                  {ct?.title ?? s}
                </Link>
              </li>
            );
          })}
        </ul>

        <FAQSection faqs={profile.faqs} />
        <RelatedLinks links={getProfileRelatedLinks(slug)} />
      </PageShell>
    </>
  );
}
