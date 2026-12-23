const GOV_UK_NOTES =
  "https://www.gov.uk/government/publications/nigeria-country-policy-and-information-notes";

/** The Home Office's own list of Nigeria notes. */
export const CPIN_INDEX_URL = GOV_UK_NOTES;

/** When every entry below was last compared with GOV.UK. Update this with the entries. */
export const CPIN_CHECKED = "23 December 2026";

export type CpinEntry = {
  /** Also the anchor on /cpin-country-guidance */
  id: string;
  topic: string;
  heading: string;
  version: string;
  versionDate: string;
  published: string;
  /** Last date of the country information used in the note, where the note gives one. */
  researchTo?: string;
  /** One-line summary for the table. */
  keyFinding: string;
  risk?: string;
  protection?: string;
  relocation?: string;
  comment?: string;
  href: string;
  profileHref?: string;
  profileLabel?: string;
};

/** Newest first. */
export const cpinQuickReference: CpinEntry[] = [
  {
    id: "trafficking",
    topic: "Trafficking of women",
    heading: "Trafficking of women CPIN, October 2026",
    version: "7.0",
    versionDate: "October 2026",
    published: "18 November 2026",
    researchTo: "5 October 2026",
    keyFinding: "Risk depends on the woman's circumstances. Protection is generally available but uneven.",
    risk: "Having been trafficked before is generally not enough, on its own, to show a real risk on return. The note lists factors that can make a woman more vulnerable, including unpaid debts, earlier threats, family involvement, no supportive family, poverty and poor mental health.",
    protection:
      "Generally likely to be available from the state, although the note calls its effectiveness uneven and points to corruption, underfunding and limited shelter space.",
    relocation:
      "Depends on the individual. The note follows HD (Trafficked women) Nigeria CG [2016] UKUT 454 (IAC): relocation is unlikely to be a viable alternative for a woman whose vulnerabilities point to a real risk of being trafficked.",
    // GOV.UK kept the April 2022 address when it published the October 2026 version.
    href: `${GOV_UK_NOTES}/country-policy-and-information-note-trafficking-of-women-nigeria-april-2022-accessible-version`,
    profileHref: "/asylum-profiles/trafficking-juju",
    profileLabel: "Trafficking and juju evidence",
  },
  {
    id: "ipob-separatist",
    topic: "Separatist groups in the South-East (IPOB, MASSOB)",
    heading: "Separatist groups (IPOB and MASSOB) CPIN, April 2026",
    version: "4.0",
    versionDate: "April 2026",
    published: "14 April 2026",
    researchTo: "27 January 2026",
    keyFinding: "Not every IPOB supporter is at risk. It depends on the person's role and likely treatment.",
    risk: "People fleeing prosecution for a criminal offence linked to IPOB are generally not refugees. Disproportionate or discriminatory punishment, torture, or detention in degrading or inhuman conditions is likely to amount to persecution. MASSOB supporters, and people active only outside Nigeria, are unlikely to be at risk.",
    protection: "Not likely to be available where the person has a well-founded fear of the state.",
    relocation: "Not likely to be possible where the person has a well-founded fear of the state.",
    href: `${GOV_UK_NOTES}/country-policy-and-information-note-separatist-groups-in-the-south-east-nigeria-april-2026-accessible`,
    profileHref: "/asylum-profiles/ipob-biafra",
    profileLabel: "IPOB and Biafra evidence",
  },
  {
    id: "medical",
    topic: "Medical treatment and healthcare",
    heading: "Medical treatment and healthcare, December 2025",
    version: "5.0",
    versionDate: "December 2025",
    published: "6 January 2026",
    researchTo: "12 December 2025",
    keyFinding: "Country information only. It takes no position on whether a claim should succeed.",
    comment:
      "This is a country information note, not a policy note. It describes healthcare in Nigeria for cases where someone says that removal would breach Article 3 or Article 8 of the European Convention on Human Rights because of a health condition. It gives no view on risk, protection or relocation.",
    href: `${GOV_UK_NOTES}/country-information-note-medical-treatment-and-healthcare-nigeria-december-2025-accessible`,
  },
  {
    id: "sogiesc",
    topic: "Sexual orientation, gender identity and expression, and sex characteristics",
    heading: "Sexual orientation and gender identity CPIN, June 2025",
    version: "4.0",
    versionDate: "June 2025",
    published: "30 June 2025",
    researchTo: "15 April 2025",
    keyFinding: "Real risk is likely. Protection and relocation are not likely to be available.",
    risk: "LGBT+ people are likely to face a real risk of persecution or serious harm from the state, from others, or from both.",
    protection: "Not likely to be available.",
    relocation: "Not likely to be viable.",
    href: `${GOV_UK_NOTES}/country-policy-and-information-note-sexual-orientation-gender-identity-and-expression-and-sex-characteristics-nigeria-june-2025-accessible`,
    profileHref: "/asylum-profiles/lgbtq-asylum-nigeria",
    profileLabel: "LGBTQ+ asylum evidence",
  },
  {
    id: "actors-of-protection",
    topic: "Actors of protection",
    heading: "Actors of protection CPIN, August 2024",
    version: "3.0",
    versionDate: "August 2024",
    published: "23 August 2024",
    researchTo: "July 2024",
    keyFinding: "The state is generally willing and able to protect, with exceptions.",
    protection:
      "In general the state is willing and able to protect people from non-state actors, including rogue state actors. It may be unwilling where the person fears a vigilante group member. Protection is likely to be difficult to access in areas of armed conflict or gang control, and may be harder for women, people without money and certain groups.",
    href: `${GOV_UK_NOTES}/country-policy-and-information-note-actors-of-protection-nigeria-august-2024-accessible`,
    profileHref: "/asylum-profiles/actors-of-protection",
    profileLabel: "State protection evidence",
  },
  {
    id: "internal-relocation",
    topic: "Internal relocation",
    heading: "Internal relocation CPIN, July 2024",
    version: "3.0",
    versionDate: "July 2024",
    published: "19 July 2024",
    researchTo: "30 May 2024",
    keyFinding: "Often possible for people who fear non-state actors, depending on their circumstances.",
    relocation:
      "Someone who fears non-state or rogue state actors is likely to be able to move, particularly to a larger city such as Abuja or Lagos. It may be harder for single women, elderly people and people outside their ethnic group's traditional area, unless they have support there. Decision makers must show that relocation is reasonable for the individual.",
    comment:
      "The note also says that a refused claim from a man is likely to be certified as clearly unfounded, while a refused claim from a woman is not.",
    href: `${GOV_UK_NOTES}/country-policy-and-information-note-internal-relocation-july-2024-accessible`,
    profileHref: "/asylum-profiles/internal-relocation-lagos",
    profileLabel: "Internal relocation evidence",
  },
  {
    id: "fgm",
    topic: "Female genital mutilation (FGM)",
    heading: "Female genital mutilation (FGM) CPIN, July 2022",
    version: "3.0",
    versionDate: "July 2022",
    published: "12 August 2022",
    keyFinding: "Risk depends on family, ethnic group, area and age. The oldest current note.",
    risk: "Depends on the person, including ethnic group, practice in the family and community, home area, age and education.",
    protection:
      "The state is generally willing or able to protect, but this varies by state. The note says protection is limited in Borno, Adamawa, Yobe, Plateau, Benue, Nasarawa, Taraba and Zamfara in particular.",
    relocation: "May be possible to escape a localised threat, depending on the person's circumstances and support.",
    href: `${GOV_UK_NOTES}/country-policy-and-information-note-female-genital-mutilation-fgm-nigeria-july-2022-accessible`,
    profileHref: "/asylum-profiles/fgm-gbv",
    profileLabel: "FGM evidence",
  },
];

export function getCpin(id: string | undefined): CpinEntry | undefined {
  return id ? cpinQuickReference.find((c) => c.id === id) : undefined;
}

/* Previous version, replaced on 23 Dec 2026. Several statements did not match the Home Office notes they cited. */
// export const cpinQuickReference: CpinEntry[] = [
//   {
//     topic: "Actors of Protection",
//     versionDate: "August 2024",
//     keyFinding: "Protection generally limited outside Lagos/Abuja",
//   },
//   {
//     topic: "Separatist Groups South-East (IPOB)",
//     versionDate: "April 2026",
//     keyFinding: "Members/supporters face arrest risk",
//   },
//   {
//     topic: "SOGIESC",
//     versionDate: "June 2025",
//     keyFinding: "State protection generally unavailable for LGBTQ+",
//   },
//   {
//     topic: "FGM",
//     versionDate: "Updated 2024",
//     keyFinding: "Enforcement of prohibition inconsistent",
//   },
//   {
//     topic: "Trafficking of Women",
//     versionDate: "Updated 2024",
//     keyFinding: "State protection inadequate for victims",
//   },
//   {
//     topic: "Medical Treatment",
//     versionDate: "December 2025",
//     keyFinding: "Variable access to healthcare",
//   },
//   {
//     topic: "Internal Relocation",
//     versionDate: "Current",
//     keyFinding: "Lagos and Abuja viable for some profiles",
//   },
// ];
