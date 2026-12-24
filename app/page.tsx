import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/forms/ContactForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { homepageGraph, websiteSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/metadata";
import { SITE_SCOPE } from "@/lib/constants";
import { asylumProfiles } from "@/data/asylum-profiles";
import { reportListings } from "@/data/services";

const featured = asylumProfiles.slice(0, 6);

export const metadata = createMetadata({
  // Was "NigeriaExpert | Nigeria Country Expert Reports" until 23 Dec 2026.
  title: "Nigeria Country Expert Reports for Asylum Appeals",
  description:
    "Nigeria country expert reports for immigration solicitors. Profile-specific evidence on LGBTQ+, IPOB, FGM, Boko Haram, trafficking, and related asylum issues.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={[homepageGraph(), websiteSchema()]} />

      <section className="relative isolate overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/hero-adire.jpg"
            alt=""
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/92 to-paper/55" />
        </div>
        <div className="lg:grid lg:min-h-[calc(100vh-4.5rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(22rem,0.95fr)]">
          <div className="flex flex-col justify-center px-4 py-12 sm:px-6 lg:px-12 lg:py-16 xl:px-16">
            <p className="text-sm text-clay">Country expert evidence</p>
            <h1 className="font-display mt-3 max-w-xl text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Nigeria country reports for asylum and immigration appeals
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-mute">
              Independent expert evidence on LGBTQ+, IPOB, Boko Haram, FGM and trafficking claims, and on
              the questions a Home Office CPIN leaves open on the appellant&apos;s facts.
            </p>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-6">
              <div>
                <dt className="text-xs text-mute">Turnaround</dt>
                <dd className="font-display mt-1 text-xl font-semibold text-ink">2–3 weeks</dd>
              </div>
              <div>
                <dt className="text-xs text-mute">Urgent</dt>
                <dd className="font-display mt-1 text-xl font-semibold text-ink">5 days</dd>
              </div>
              <div>
                <dt className="text-xs text-mute">Funding</dt>
                <dd className="font-display mt-1 text-xl font-semibold text-ink">Legal Aid</dd>
              </div>
            </dl>
          </div>

          <div id="enquire" className="scroll-mt-24 bg-stone/95 backdrop-blur-sm">
            <div className="relative h-40 sm:h-48 lg:h-44">
              <Image
                src="/images/laterite-hibiscus.jpg"
                alt="Laterite earth and hibiscus petals on a case file"
                fill
                className="object-cover object-center"
                sizes="(min-width: 1024px) 42vw, 100vw"
              />
            </div>
            <div className="px-4 py-8 sm:px-8 lg:px-10 lg:py-10">
              <h2 className="font-display text-2xl font-semibold text-ink">Request a report</h2>
              <p className="mt-2 text-sm text-mute">Five fields. We reply within one business day.</p>
              <div className="mt-6">
                <ContactForm compact />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border px-4 py-6 sm:px-6 lg:px-12">
        <p className="mx-auto max-w-6xl text-sm leading-relaxed text-mute">{SITE_SCOPE}</p>
      </section>

      <section id="profiles" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm text-clay">Asylum profiles</p>
            <h2 className="font-display mt-1 text-3xl font-semibold text-ink sm:text-4xl">
              What the tribunal actually needs
            </h2>
          </div>
          <Link href="/asylum-profiles" className="shrink-0 text-sm text-hibiscus hover:underline">
            All profiles
          </Link>
        </div>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2">
          {featured.map((p) => (
            <li key={p.slug}>
              <Link href={`/asylum-profiles/${p.slug}`} className="group block">
                <h3 className="font-display text-xl font-semibold text-ink group-hover:text-hibiscus">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{p.metaDescription}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-stone py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
          <div className="relative min-h-[16rem] overflow-hidden border border-border sm:min-h-[20rem]">
            <Image
              src="/images/lagos-harbour.jpg"
              alt="Lagos harbour quay in late afternoon light"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
          <div>
            <p className="text-sm text-clay">Why this evidence</p>
            <h2 className="font-display mt-1 text-3xl font-semibold text-ink sm:text-4xl">
              Refusals turn on profile, not nationality
            </h2>
            <div className="mt-5 space-y-5 text-mute leading-relaxed">
              {/* Replaced 23 Dec 2026:
              <p>
                Home Office decisions often lean on generic CPIN positions that miss SSMPA
                criminalisation, IPOB diaspora activity, North-East conflict exposure, FGM risk by
                ethnicity and locality, or trafficking with juju coercion.
              </p>
              <p>
                Reports are drafted for Immigration Tribunal Practice Direction paragraph 10 and the
                Adam Pipe October 2025 expert evidence guide. Current CPINs cited include April 2026
                IPOB, June 2025 SOGIESC, August 2024 actors of protection, and EUAA Country Guidance
                Nigeria 2026 — applied to the appellant&apos;s facts.
              </p>
              */}
              <p>
                A Home Office note describes the general position. It cannot say how a particular person
                would be treated: which IPOB faction they were linked to, what is usual in their family
                and home area, or whether they still owe money to traffickers.
              </p>
              <p>
                Reports for the First-tier Tribunal follow section 9 of its Practice Direction. They work
                from the current Home Office notes, including trafficking of women (October 2026),
                separatist groups (April 2026) and sexual orientation and gender identity (June 2025).
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                <Link
                  href="/cpin-country-guidance"
                  className="inline-flex min-h-[44px] items-center text-hibiscus hover:underline"
                >
                  Current Nigeria CPINs
                </Link>
                <Link
                  href="/blog/nigeria-asylum-evidence-distinguishing-information-from-expert-opinion"
                  className="inline-flex min-h-[44px] items-center text-hibiscus hover:underline"
                >
                  Country information vs expert opinion
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-sm text-clay">How it works</p>
        <h2 className="font-display mt-1 text-3xl font-semibold text-ink sm:text-4xl">Three steps</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {[
            {
              title: "Send the case note",
              body: "Name, firm, email, deadline, and the profile the report must address.",
            },
            {
              title: "Confirm scope",
              body: "We reply within one business day with availability, timeline, and Legal Aid rates where relevant.",
            },
            {
              title: "Receive the report",
              body: "Practice Direction compliant evidence for FTT or Upper Tribunal, typically in 2–3 weeks.",
            },
          ].map((step) => (
            <div key={step.title}>
              <h3 className="font-display text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{step.body}</p>
            </div>
          ))}
        </div>
        <Link
          href="/how-to-instruct"
          className="mt-8 inline-flex min-h-[44px] items-center text-sm text-hibiscus hover:underline"
        >
          Full referral process
        </Link>
      </section>

      <section className="border-t border-border py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-clay">Reports</p>
          <h2 className="font-display mt-1 text-3xl font-semibold text-ink">What we deliver</h2>
          <ul className="mt-8 flex flex-wrap gap-3">
            {reportListings.map((s) => (
              <li key={s.id}>
                <Link
                  href={s.href}
                  className="inline-flex min-h-[44px] items-center border border-border bg-paper px-4 py-2 text-sm text-ink transition hover:border-hibiscus hover:text-hibiscus"
                >
                  {s.navLabel}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
