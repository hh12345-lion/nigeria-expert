import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { FAQSection } from "@/components/ui/FAQSection";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { ResponsiveTableWrap } from "@/components/ui/ResponsiveTableWrap";
import { createMetadata } from "@/lib/metadata";
import { articleSchema } from "@/lib/schema";
import { cpinQuickReference, CPIN_CHECKED, CPIN_INDEX_URL } from "@/data/cpin-data";
import { asylumProfiles } from "@/data/asylum-profiles";
import { getCpinRelatedLinks } from "@/data/related-links";
import { JsonLd } from "@/components/ui/JsonLd";

const PAGE_TITLE = "Nigeria CPINs: the current Home Office country notes";
const PAGE_DESCRIPTION =
  "The seven current Nigeria CPINs, with dates, what each says on risk, protection and relocation, and links to GOV.UK. Includes the October 2026 trafficking note.";

const cpinFaqs = [
  {
    question: "What is a CPIN?",
    answer:
      "CPIN stands for country policy and information note. The Home Office publishes these notes for its own decision makers. Most contain an assessment, which is the Home Office's position on a type of claim, followed by the country information it is based on.",
  },
  {
    question: "Which Nigeria CPIN is the most recent?",
    answer:
      "The note on trafficking of women, version 7.0, dated October 2026 and published on 18 November 2026. Before that came separatist groups in the South-East (April 2026) and the information note on medical treatment and healthcare (December 2025).",
  },
  {
    question: "Is there a CPIN on Boko Haram?",
    answer:
      "Not any more. The July 2021 note on Islamist extremist groups in North East Nigeria was removed on 18 September 2025. The Home Office said it had no plans to maintain or update it.",
  },
  {
    question: "Is a CPIN binding on the tribunal?",
    answer:
      "No. A CPIN sets out the Home Office's position. The tribunal weighs it with the rest of the evidence. Country guidance decisions of the Upper Tribunal, such as HD (Trafficked women) Nigeria, have a different and stronger status.",
  },
  {
    question: "Can expert evidence challenge a CPIN?",
    answer:
      "Yes. An expert can show that a note is out of date, that its sources do not support a general statement, or that the person's circumstances fall outside it. The report needs to give its sources and explain its reasoning.",
  },
];

export const metadata = createMetadata({
  title: "Nigeria CPIN: Current Home Office Country Notes 2026",
  description: PAGE_DESCRIPTION,
  path: "/cpin-country-guidance",
});

const linkClass = "font-semibold text-hibiscus hover:underline";

export default function CpinCountryGuidancePage() {
  const crumbs = [{ label: "Home", href: "/" }, { label: "Nigeria CPINs" }];

  return (
    <>
      <PageJsonLd breadcrumbs={crumbs} faqs={cpinFaqs} path="/cpin-country-guidance" />
      <JsonLd
        data={articleSchema({
          headline: PAGE_TITLE,
          description: PAGE_DESCRIPTION,
          path: "/cpin-country-guidance",
        })}
      />
      <PageShell
        title={PAGE_TITLE}
        subtitle="What each note says, when it was written, and where to read it in full."
        breadcrumbs={crumbs}
      >
        <p className="text-mute leading-relaxed">
          The Home Office currently publishes seven country notes on Nigeria. The newest covers the trafficking of
          women. It is dated October 2026 and was published on 18 November 2026. The oldest, on female genital
          mutilation, dates from July 2022.
        </p>
        <p className="mt-4 text-mute leading-relaxed">
          The summaries below are ours, checked against GOV.UK on {CPIN_CHECKED}. Always read and cite the note itself.
          You can find them all on the{" "}
          <a href={CPIN_INDEX_URL} className={linkClass} target="_blank" rel="noopener noreferrer">
            Home Office list of Nigeria notes
          </a>
          .
        </p>

        <h2 className="mt-10 text-xl font-bold text-ink">Current Nigeria CPINs at a glance</h2>
        <div className="mt-4">
          <ResponsiveTableWrap>
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <caption className="sr-only">Current Home Office country notes on Nigeria, newest first</caption>
              <thead>
                <tr className="border-b border-border bg-stone">
                  <th className="px-4 py-3 text-left font-semibold text-ink">Note</th>
                  <th className="px-4 py-3 text-left font-semibold text-ink">Version</th>
                  <th className="px-4 py-3 text-left font-semibold text-ink">Published</th>
                  <th className="px-4 py-3 text-left font-semibold text-ink">In short</th>
                </tr>
              </thead>
              <tbody>
                {cpinQuickReference.map((row) => (
                  <tr key={row.id} className="border-b border-border align-top">
                    <td className="px-4 py-3">
                      <a href={`#${row.id}`} className={linkClass}>
                        {row.topic}
                      </a>
                    </td>
                    <td className="px-4 py-3 text-mute">
                      {row.version}, {row.versionDate}
                    </td>
                    <td className="px-4 py-3 text-mute">{row.published}</td>
                    <td className="px-4 py-3 text-mute">{row.keyFinding}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ResponsiveTableWrap>
        </div>

        <h2 className="mt-10 text-xl font-bold text-ink">What has changed recently</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-mute leading-relaxed">
          <li>
            <strong className="font-semibold text-ink">18 November 2026:</strong> the note on trafficking of women was
            updated. It replaced the April 2022 version.
          </li>
          <li>
            <strong className="font-semibold text-ink">14 April 2026:</strong> an updated note on separatist groups in
            the South-East was published.
          </li>
          <li>
            <strong className="font-semibold text-ink">6 January 2026:</strong> the December 2025 information note on
            medical treatment and healthcare was added.
          </li>
          <li>
            <strong className="font-semibold text-ink">18 September 2025:</strong> the July 2021 note on Islamist
            extremist groups in North East Nigeria was removed.
          </li>
          <li>
            <strong className="font-semibold text-ink">30 June 2025:</strong> the current note on sexual orientation and
            gender identity was added.
          </li>
        </ul>

        {cpinQuickReference.map((note) => (
          <section key={note.id} id={note.id} className="scroll-mt-24 mt-10 border-t border-border pt-8">
            <h2 className="text-xl font-bold text-ink">{note.heading}</h2>
            <p className="mt-2 text-sm text-mute">
              Version {note.version}. Published {note.published}.
              {note.researchTo ? ` Uses information available up to ${note.researchTo}.` : ""}
            </p>
            {(note.risk || note.protection || note.relocation) && (
              <dl className="mt-4 space-y-4 leading-relaxed">
                {note.risk && (
                  <div>
                    <dt className="font-semibold text-ink">Risk</dt>
                    <dd className="mt-1 text-mute">{note.risk}</dd>
                  </div>
                )}
                {note.protection && (
                  <div>
                    <dt className="font-semibold text-ink">State protection</dt>
                    <dd className="mt-1 text-mute">{note.protection}</dd>
                  </div>
                )}
                {note.relocation && (
                  <div>
                    <dt className="font-semibold text-ink">Internal relocation</dt>
                    <dd className="mt-1 text-mute">{note.relocation}</dd>
                  </div>
                )}
              </dl>
            )}
            {note.comment && <p className="mt-4 text-mute leading-relaxed">{note.comment}</p>}
            <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
              <a
                href={note.href}
                className={`${linkClass} inline-flex min-h-[44px] items-center`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Read the note on GOV.UK
              </a>
              {note.profileHref && (
                <Link href={note.profileHref} className={`${linkClass} inline-flex min-h-[44px] items-center`}>
                  {note.profileLabel}
                </Link>
              )}
            </p>
          </section>
        ))}

        <section id="boko-haram" className="scroll-mt-24 mt-10 border-t border-border pt-8">
          <h2 className="text-xl font-bold text-ink">Topics with no current note</h2>
          <p className="mt-4 text-mute leading-relaxed">
            There is no current note on Boko Haram or ISWAP. If a refusal letter quotes the July 2021 note on Islamist
            extremist groups, it is quoting guidance that has been withdrawn. Our page on{" "}
            <Link href="/asylum-profiles/boko-haram-northeast" className={linkClass}>
              Boko Haram and ISWAP
            </Link>{" "}
            sets out what the remaining notes say.
          </p>
          <p className="mt-4 text-mute leading-relaxed">
            There is also no dedicated note on{" "}
            <Link href="/asylum-profiles/political-persecution" className={linkClass}>
              political opponents, journalists or activists
            </Link>
            , or on gender-based violence other than trafficking and FGM.
          </p>
        </section>

        <section id="euaa-2026" className="scroll-mt-24 mt-10 border-t border-border pt-8">
          <h2 className="text-xl font-bold text-ink">European Union country guidance</h2>
          <p className="mt-4 text-mute leading-relaxed">
            The European Union Agency for Asylum published an updated{" "}
            <a
              href="https://www.euaa.europa.eu/publications/country-guidance-nigeria-1"
              className={linkClass}
              target="_blank"
              rel="noopener noreferrer"
            >
              Country Guidance: Nigeria
            </a>{" "}
            on 17 March 2026, replacing its October 2021 edition. It is written for European Union member states and does
            not bind UK tribunals, but it can be useful to compare with the Home Office position.
          </p>
        </section>

        <h2 className="mt-10 border-t border-border pt-8 text-xl font-bold text-ink">Using a CPIN in an appeal</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-6 text-mute leading-relaxed">
          <li>
            <strong className="font-semibold text-ink">Check the version.</strong> Compare the date quoted in the
            refusal letter with the table above. A note can be replaced while a case is waiting.
          </li>
          <li>
            <strong className="font-semibold text-ink">Check when the research stopped.</strong> Most notes give a date
            after which nothing was included. Later events need other evidence.
          </li>
          <li>
            <strong className="font-semibold text-ink">Separate the assessment from the information.</strong> The
            assessment is the Home Office&apos;s view. The country information further down can give more support
            to a claim than the summary suggests.
          </li>
          <li>
            <strong className="font-semibold text-ink">Test the general against the particular.</strong> Words such as
            &ldquo;in general&rdquo; and &ldquo;likely&rdquo; leave room for the person&apos;s own circumstances.
          </li>
        </ol>
        <p className="mt-4 text-mute leading-relaxed">
          A country expert should not simply repeat a note. Where the note supports the person, the expert can say how it
          applies to them. Where it does not, the expert can examine its sources and set out other evidence. See our{" "}
          <Link href="/services/cpin-challenge" className={linkClass}>
            CPIN challenge reports
          </Link>
          , or{" "}
          <Link href="/how-to-instruct" className={linkClass}>
            how to request a report
          </Link>
          .
        </p>

        <div className="mt-10 rounded-[8px] border border-border bg-stone p-6">
          <h2 className="font-semibold text-ink">Expert evidence by type of claim</h2>
          <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
            {asylumProfiles.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/asylum-profiles/${p.slug}`}
                  className="inline-flex min-h-[44px] items-center text-hibiscus hover:underline"
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <FAQSection faqs={cpinFaqs} />
        <RelatedLinks links={getCpinRelatedLinks()} />
      </PageShell>
    </>
  );
}

/* Previous page, replaced on 23 Dec 2026. Several statements did not match the Home Office notes they cited. */
// const cpinFaqs = [
//   {
//     question: "What is a CPIN in UK asylum law?",
//     answer:
//       "A Country Policy Information Note (CPIN) is a Home Office document setting out the UK government's position on country conditions for asylum decision-making. CPINs are not binding on immigration tribunals but carry significant weight. Nigeria has multiple updated CPINs in 2025 to 2026 covering SOGIESC, IPOB, actors of protection, FGM, and trafficking.",
//   },
//   {
//     question: "Which Nigeria CPINs were updated in 2025 to 2026?",
//     answer:
//       "Key updates include the June 2025 SOGIESC CPIN, April 2026 Separatist Groups South-East (IPOB) CPIN, August 2024 Actors of Protection CPIN, updated 2024 FGM and Trafficking of Women CPINs, December 2025 Medical Treatment CPIN, and EUAA Country Guidance Nigeria 2026 published March 2026.",
//   },
//   {
//     question: "Can expert evidence challenge Home Office CPIN findings?",
//     answer:
//       "Yes. Expert witnesses provide independent analysis beyond CPIN reproduction. Where the CPIN does not reflect the appellant's profile, the expert may challenge findings with field research, NGO reports, and profile-specific evidence on actors of protection, internal relocation, and SOGIESC.",
//   },
// ];
//
// export const metadata = createMetadata({
//   title: "Nigeria CPIN & Country Guidance 2025-2026 | Asylum Solicitor Guide",
//   description:
//     "Current Home Office CPINs and EUAA country guidance on Nigeria for UK asylum practitioners: IPOB, LGBTQ+, FGM, Boko Haram, actors of protection, and internal relocation.",
//   path: "/cpin-country-guidance",
// });
//
// export default function CpinCountryGuidancePage() {
//   const crumbs = [{ label: "Home", href: "/" }, { label: "CPIN & Country Guidance" }];
//
//   return (
//     <>
//       <PageJsonLd breadcrumbs={crumbs} faqs={cpinFaqs} path="/cpin-country-guidance" />
//       <JsonLd
//         data={articleSchema({
//           headline: "Nigeria CPIN & Country Guidance 2025-2026: A Guide for UK Asylum Solicitors",
//           description:
//             "Current Home Office CPINs and EUAA country guidance on Nigeria for UK asylum practitioners: IPOB, LGBTQ+, FGM, Boko Haram, actors of protection, and internal relocation.",
//           path: "/cpin-country-guidance",
//         })}
//       />
//       <PageShell
//         title="Nigeria CPIN & Country Guidance 2025-2026: A Guide for UK Asylum Solicitors"
//         subtitle="Current Home Office CPINs, EUAA guidance, and the expert witness role beyond generic country policy."
//         breadcrumbs={crumbs}
//       >
//         <p className="text-mute leading-relaxed">
//           A Country Policy Information Note (CPIN) is a Home Office document setting out the UK government&apos;s
//           position on country conditions for asylum decision-making. CPINs are not binding on immigration tribunals
//           but carry significant weight. For Nigerian asylum claims, multiple CPINs have been updated in 2025 to 2026,
//           making current knowledge essential for both solicitors and expert witnesses.
//         </p>
//         <p className="mt-4 text-mute leading-relaxed">
//           This guide provides a quick reference to all current Nigeria CPINs, summarises the EUAA Country Guidance
//           Nigeria 2026, and explains how expert reports relate to and may challenge CPIN findings. It is designed for
//           immigration solicitors, Legal Aid practitioners, and barristers instructing Nigeria country experts.
//         </p>
//
//         <h2 className="mt-10 text-xl font-bold text-ink">Current Nigeria CPINs: Quick Reference Table</h2>
//         <div className="mt-4">
//           <ResponsiveTableWrap>
//             <table className="w-full min-w-[600px] border-collapse text-sm">
//               <caption className="mb-3 text-left text-base font-semibold text-ink">
//                 Nigeria CPIN quick reference for UK asylum practitioners (2025 to 2026)
//               </caption>
//               <thead>
//                 <tr className="border-b border-border bg-stone">
//                   <th className="px-4 py-3 text-left font-semibold text-ink">CPIN Topic</th>
//                   <th className="px-4 py-3 text-left font-semibold text-ink">Version/Date</th>
//                   <th className="px-4 py-3 text-left font-semibold text-ink">Key Finding</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {cpinQuickReference.map((row) => (
//                   <tr key={row.topic} className="border-b border-border">
//                     <td className="px-4 py-3 text-mute">{row.topic}</td>
//                     <td className="px-4 py-3 text-mute">{row.versionDate}</td>
//                     <td className="px-4 py-3 text-mute">{row.keyFinding}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </ResponsiveTableWrap>
//         </div>
//
//         <section id="sogiesc" className="scroll-mt-24 mt-10">
//           <h2 className="text-xl font-bold text-ink">June 2025 SOGIESC CPIN</h2>
//           <p className="mt-4 text-mute leading-relaxed">
//             The June 2025 CPIN on sexual orientation, gender identity and expression, and sex characteristics (SOGIESC)
//             in Nigeria confirms that state protection is generally unavailable for LGBTQ+ individuals. SSMPA 2013
//             criminalises same-sex conduct nationwide, with death penalty under Sharia in 12 northern states. See the{" "}
//             <Link href="/asylum-profiles/lgbtq-asylum-nigeria" className="font-semibold text-hibiscus hover:underline">
//               LGBTQ+ asylum profile
//             </Link>{" "}
//             and{" "}
//             <Link href="/guides/lgbtq-nigeria-asylum-guide" className="font-semibold text-hibiscus hover:underline">
//               LGBTQ+ expert evidence guide
//             </Link>
//             .
//           </p>
//         </section>
//
//         <section id="ipob-separatist" className="scroll-mt-24 mt-10">
//           <h2 className="text-xl font-bold text-ink">April 2026 IPOB & Separatist Groups CPIN</h2>
//           <p className="mt-4 text-mute leading-relaxed">
//             The April 2026 CPIN on separatist groups in Nigeria&apos;s South-East covers IPOB, MASSOB, and related
//             movements. Members and supporters face arrest risk. Expert evidence addresses proscription, diaspora activity,
//             and profile-specific risk. See the{" "}
//             <Link href="/asylum-profiles/ipob-biafra" className="font-semibold text-hibiscus hover:underline">
//               IPOB & Biafra profile
//             </Link>{" "}
//             and{" "}
//             <Link href="/guides/ipob-biafra-expert-guide" className="font-semibold text-hibiscus hover:underline">
//               IPOB expert evidence guide
//             </Link>
//             .
//           </p>
//         </section>
//
//         <section id="euaa-2026" className="scroll-mt-24 mt-10">
//           <h2 className="text-xl font-bold text-ink">EUAA Country Guidance Nigeria 2026</h2>
//           <p className="mt-4 text-mute leading-relaxed">
//             The European Union Agency for Asylum (EUAA) published Country Guidance Nigeria 2026 in March 2026. While
//             primarily intended for EU member states; tribunals may also consider EUAA guidance alongside Home Office CPINs,
//             particularly where the guidance provides more recent or detailed analysis.
//           </p>
//           <p className="mt-4 text-mute leading-relaxed">
//             Key EUAA 2026 findings relevant to UK practice include: state protection is generally unavailable for LGBTQ+
//             individuals nationwide; IPOB members and supporters face real risk in the South-East; state protection is
//             limited in North-Eastern states affected by Boko Haram; and internal relocation to Lagos or Abuja is profile-
//             specific rather than universally available.
//           </p>
//         </section>
//
//         <section id="actors-of-protection" className="scroll-mt-24 mt-10">
//           <h2 className="text-xl font-bold text-ink">August 2024 Actors of Protection CPIN</h2>
//           <p className="mt-4 text-mute leading-relaxed">
//             The August 2024 updated CPIN on actors of protection confirms that protection is generally available in Lagos
//             and Abuja for many profiles, but is limited or unavailable for LGBTQ+ individuals, IPOB members, Boko Haram
//             targets in the North-East, and trafficking victims in high-risk areas. See the{" "}
//             <Link href="/asylum-profiles/actors-of-protection" className="font-semibold text-hibiscus hover:underline">
//               actors of protection profile
//             </Link>
//             .
//           </p>
//         </section>
//
//         <section id="internal-relocation" className="scroll-mt-24 mt-10">
//           <h2 className="text-xl font-bold text-ink">Internal Relocation: Lagos & Abuja</h2>
//           <p className="mt-4 text-mute leading-relaxed">
//             Lagos and Abuja are frequently proposed as internal relocation alternatives. Viability depends entirely on
//             the appellant&apos;s profile. LGBTQ+ Nigerians generally cannot safely relocate because SSMPA enforcement
//             applies nationwide. See the{" "}
//             <Link href="/asylum-profiles/internal-relocation-lagos" className="font-semibold text-hibiscus hover:underline">
//               internal relocation profile
//             </Link>{" "}
//             and{" "}
//             <Link href="/services/internal-relocation-analysis" className="font-semibold text-hibiscus hover:underline">
//               internal relocation analysis service
//             </Link>
//             .
//           </p>
//         </section>
//
//         <h2 className="mt-10 text-xl font-bold text-ink">How Expert Reports Relate to CPINs</h2>
//         <p className="mt-4 text-mute leading-relaxed">
//           Expert witnesses do not simply reproduce CPIN content. The expert&apos;s role is to provide independent,
//           objective analysis of whether the appellant&apos;s specific profile creates a real risk, applying current
//           field research and source citations beyond the CPIN. Reports that merely restate CPIN findings without
//           independent analysis are identified as a red flag in the Adam Pipe October 2025 guide.
//         </p>
//         <p className="mt-4 text-mute leading-relaxed">
//           Where the CPIN supports the appellant, the expert confirms and applies the CPIN to the individual profile.
//           Where the CPIN does not support the appellant, the expert may challenge CPIN findings with field research,
//           NGO reports, and profile-specific evidence. See our{" "}
//           <Link href="/services/cpin-challenge" className="font-semibold text-hibiscus hover:underline">
//             CPIN challenge reports service
//           </Link>
//           .
//         </p>
//
//         <h2 className="mt-10 text-xl font-bold text-ink">Legal Aid Compatibility</h2>
//         <p className="mt-4 text-mute leading-relaxed">
//           Most Nigeria expert reports in asylum proceedings are Legal Aid funded through the Legal Aid Agency (LAA).
//           Prior authority is required before instruction. See our{" "}
//           <Link href="/how-to-instruct" className="font-semibold text-hibiscus hover:underline">
//             how it works page
//           </Link>{" "}
//           for the LAA prior authority process and typical UK Legal Aid rates.
//         </p>
//
//         <div className="mt-10 rounded-[8px] border border-border bg-stone p-6">
//           <h3 className="font-semibold text-ink">All Nigerian Asylum Profiles</h3>
//           <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
//             <li><Link href="/asylum-profiles/lgbtq-asylum-nigeria" className="text-hibiscus hover:underline">LGBTQ+ Asylum Nigeria</Link></li>
//             <li><Link href="/asylum-profiles/ipob-biafra" className="text-hibiscus hover:underline">IPOB & Biafra Separatists</Link></li>
//             <li><Link href="/asylum-profiles/boko-haram-northeast" className="text-hibiscus hover:underline">Boko Haram North-East</Link></li>
//             <li><Link href="/asylum-profiles/fgm-gbv" className="text-hibiscus hover:underline">FGM & Gender-Based Violence</Link></li>
//             <li><Link href="/asylum-profiles/trafficking-juju" className="text-hibiscus hover:underline">Trafficking & Juju Rituals</Link></li>
//             <li><Link href="/asylum-profiles/actors-of-protection" className="text-hibiscus hover:underline">Actors of Protection</Link></li>
//             <li><Link href="/asylum-profiles/internal-relocation-lagos" className="text-hibiscus hover:underline">Internal Relocation Lagos & Abuja</Link></li>
//             <li><Link href="/asylum-profiles/political-persecution" className="text-hibiscus hover:underline">Political Persecution</Link></li>
//           </ul>
//         </div>
//
//         <div className="mt-8 rounded-[8px] border border-border bg-stone p-6">
//           <h3 className="font-semibold text-ink">Solicitor Guides</h3>
//           <ul className="mt-4 space-y-2 text-sm">
//             {guides.map((g) => (
//               <li key={g.slug}>
//                 <Link href={`/guides/${g.slug}`} className="text-hibiscus hover:underline">
//                   {g.h1.replace(/:.*$/, "")}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </div>
//
//         <FAQSection faqs={cpinFaqs} />
//         <RelatedLinks links={getCpinRelatedLinks()} />
//       </PageShell>
//     </>
//   );
// }
