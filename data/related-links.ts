export type RelatedLink = { label: string; href: string };

const INSTRUCTION_LINKS: RelatedLink[] = [
  { label: "How to request a Nigeria expert report", href: "/how-to-instruct" },
  { label: "Request a report", href: "/contact" },
];

/** Appendix D: Profile Minimum Links Matrix + Rule A (how-to-instruct, contact) */
export function getProfileRelatedLinks(slug: string): RelatedLink[] {
  const map: Record<string, RelatedLink[]> = {
    "lgbtq-asylum-nigeria": [
      { label: "June 2025 CPIN on sexual orientation and gender identity", href: "/cpin-country-guidance#sogiesc" },
      // { label: "LGBTQ+ Asylum Case Type", href: "/case-types/lgbtq-asylum-nigeria" },
      { label: "Internal relocation in Nigeria", href: "/asylum-profiles/internal-relocation-lagos" },
      // { label: "LGBTQ+ Asylum Expert Evidence Guide", href: "/guides/lgbtq-nigeria-asylum-guide" },
      { label: "SSMPA (Glossary)", href: "/glossary#ssmpa-same-sex-marriage-prohibition-act-2013" },
    ],
    "ipob-biafra": [
      { label: "April 2026 CPIN on separatist groups", href: "/cpin-country-guidance#ipob-separatist" },
      // { label: "IPOB & Biafra Asylum Case Type", href: "/case-types/ipob-biafra-asylum" },
      { label: "Political persecution in Nigeria", href: "/asylum-profiles/political-persecution" },
      // { label: "IPOB & Biafra Expert Evidence Guide", href: "/guides/ipob-biafra-expert-guide" },
      { label: "IPOB (Glossary)", href: "/glossary#ipob-indigenous-people-of-biafra" },
    ],
    "boko-haram-northeast": [
      { label: "Current Nigeria CPINs", href: "/cpin-country-guidance" },
      { label: "State protection in Nigeria", href: "/asylum-profiles/actors-of-protection" },
      { label: "Fresh Claims Nigeria", href: "/case-types/fresh-claims-nigeria" },
      // { label: "Nigeria CPIN Guide for Solicitors", href: "/guides/nigeria-cpin-guide-solicitors" },
    ],
    "fgm-gbv": [
      { label: "July 2022 CPIN on FGM", href: "/cpin-country-guidance#fgm" },
      // { label: "FGM Asylum Case Type", href: "/case-types/fgm-asylum" },
      { label: "Internal relocation in Nigeria", href: "/asylum-profiles/internal-relocation-lagos" },
      // { label: "FGM Expert Evidence Guide", href: "/guides/fgm-nigeria-guide" },
      { label: "FGM (Glossary)", href: "/glossary#fgm-female-genital-mutilation" },
    ],
    "trafficking-juju": [
      { label: "October 2026 CPIN on trafficking of women", href: "/cpin-country-guidance#trafficking" },
      // { label: "Trafficking & NRM Case Type", href: "/case-types/trafficking-nrm" },
      { label: "Internal relocation in Nigeria", href: "/asylum-profiles/internal-relocation-lagos" },
      // { label: "Trafficking & Juju Expert Evidence Guide", href: "/guides/trafficking-juju-guide" },
      { label: "Juju Rituals (Glossary)", href: "/glossary#juju-rituals" },
      { label: "NRM (Glossary)", href: "/glossary#nrm-national-referral-mechanism" },
    ],
    "actors-of-protection": [
      { label: "August 2024 CPIN on actors of protection", href: "/cpin-country-guidance#actors-of-protection" },
      { label: "Internal relocation in Nigeria", href: "/asylum-profiles/internal-relocation-lagos" },
      { label: "CPIN Challenge Reports", href: "/services/cpin-challenge" },
      // { label: "Nigeria CPIN Guide for Solicitors", href: "/guides/nigeria-cpin-guide-solicitors" },
      { label: "State Protection (Glossary)", href: "/glossary#state-protection" },
    ],
    "internal-relocation-lagos": [
      { label: "July 2024 CPIN on internal relocation", href: "/cpin-country-guidance#internal-relocation" },
      { label: "State protection in Nigeria", href: "/asylum-profiles/actors-of-protection" },
      { label: "CPIN Challenge Reports", href: "/services/cpin-challenge" },
      // { label: "Nigeria CPIN Guide for Solicitors", href: "/guides/nigeria-cpin-guide-solicitors" },
      { label: "Internal Relocation (Glossary)", href: "/glossary#internal-relocation-alternative" },
    ],
    "political-persecution": [
      { label: "Current Nigeria CPINs", href: "/cpin-country-guidance" },
      { label: "IPOB & Biafra", href: "/asylum-profiles/ipob-biafra" },
      { label: "State protection in Nigeria", href: "/asylum-profiles/actors-of-protection" },
      // { label: "Nigeria CPIN Guide for Solicitors", href: "/guides/nigeria-cpin-guide-solicitors" },
    ],
  };

  return [...(map[slug] ?? [{ label: "CPIN & Country Guidance", href: "/cpin-country-guidance" }]), ...INSTRUCTION_LINKS];
}

/** Rule B: Guide → profile, CPIN, instruction, contact */
export function getGuideRelatedLinks(slug: string): RelatedLink[] {
  const map: Record<string, RelatedLink[]> = {
    // Guides merged into other pages on 23 Dec 2026:
    // "nigeria-cpin-guide-solicitors": [
    //   { label: "LGBTQ+ Asylum Profile", href: "/asylum-profiles/lgbtq-asylum-nigeria" },
    //   { label: "IPOB & Biafra Profile", href: "/asylum-profiles/ipob-biafra" },
    //   { label: "FGM & GBV Profile", href: "/asylum-profiles/fgm-gbv" },
    //   { label: "Trafficking & Juju Profile", href: "/asylum-profiles/trafficking-juju" },
    //   { label: "All Asylum Profiles", href: "/asylum-profiles" },
    //   { label: "CPIN & Country Guidance Pillar", href: "/cpin-country-guidance" },
    //   { label: "CPIN Challenge Service", href: "/services/cpin-challenge" },
    // ],
    // "lgbtq-nigeria-asylum-guide": [
    //   { label: "LGBTQ+ Asylum Profile", href: "/asylum-profiles/lgbtq-asylum-nigeria" },
    //   { label: "June 2025 SOGIESC CPIN", href: "/cpin-country-guidance#sogiesc" },
    //   { label: "LGBTQ+ Asylum Case Type", href: "/case-types/lgbtq-asylum-nigeria" },
    //   { label: "CPIN & Country Guidance", href: "/cpin-country-guidance" },
    // ],
    // "ipob-biafra-expert-guide": [
    //   { label: "IPOB & Biafra Profile", href: "/asylum-profiles/ipob-biafra" },
    //   { label: "April 2026 IPOB CPIN", href: "/cpin-country-guidance#ipob-separatist" },
    //   { label: "IPOB Asylum Case Type", href: "/case-types/ipob-biafra-asylum" },
    //   { label: "CPIN & Country Guidance", href: "/cpin-country-guidance" },
    // ],
    // "fgm-nigeria-guide": [
    //   { label: "FGM & GBV Profile", href: "/asylum-profiles/fgm-gbv" },
    //   { label: "FGM Asylum Case Type", href: "/case-types/fgm-asylum" },
    //   { label: "CPIN & Country Guidance", href: "/cpin-country-guidance" },
    // ],
    // "trafficking-juju-guide": [
    //   { label: "Trafficking & Juju Profile", href: "/asylum-profiles/trafficking-juju" },
    //   { label: "Trafficking & NRM Case Type", href: "/case-types/trafficking-nrm" },
    //   { label: "CPIN & Country Guidance", href: "/cpin-country-guidance" },
    // ],
    "instructing-nigeria-expert": [
      { label: "LGBTQ+ Asylum Profile", href: "/asylum-profiles/lgbtq-asylum-nigeria" },
      { label: "IPOB & Biafra Profile", href: "/asylum-profiles/ipob-biafra" },
      { label: "FGM & GBV Profile", href: "/asylum-profiles/fgm-gbv" },
      { label: "Trafficking & Juju Profile", href: "/asylum-profiles/trafficking-juju" },
      { label: "Qualifications", href: "/qualifications" },
      { label: "CPIN & Country Guidance", href: "/cpin-country-guidance" },
    ],
  };

  return [...(map[slug] ?? [{ label: "CPIN & Country Guidance", href: "/cpin-country-guidance" }]), ...INSTRUCTION_LINKS];
}

export function getCaseTypeRelatedLinks(_slug: string): RelatedLink[] {
  return [
    { label: "CPIN & Country Guidance", href: "/cpin-country-guidance" },
    { label: "How it works", href: "/how-to-instruct" },
    { label: "Qualifications", href: "/qualifications" },
    { label: "Request a report", href: "/contact" },
  ];
}

/** CPIN pillar: links to all profiles and guides per Section 3 */
export function getCpinRelatedLinks(): RelatedLink[] {
  return [
    // The page itself lists every topic page, so they are not repeated here.
    { label: "CPIN Challenge Reports", href: "/services/cpin-challenge" },
    { label: "Instructing a Nigeria expert: solicitor's guide", href: "/guides/instructing-nigeria-expert" },
    { label: "Country information and expert opinion: the difference", href: "/blog/nigeria-asylum-evidence-distinguishing-information-from-expert-opinion" },
    // { label: "Nigeria CPIN Guide", href: "/guides/nigeria-cpin-guide-solicitors" },
    { label: "How it works", href: "/how-to-instruct" },
    { label: "Request a report", href: "/contact" },
  ];
}
