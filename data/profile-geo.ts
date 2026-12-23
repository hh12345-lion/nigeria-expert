export type ProfileGeoBlock =
  | { type: "table"; caption: string; headers: string[]; rows: string[][] }
  | { type: "list"; title: string; items: string[] }
  | { type: "steps"; title: string; steps: string[] };

/** Figures and statements here come from the Home Office notes listed in data/cpin-data.ts. */
export const profileGeoContent: Record<string, ProfileGeoBlock[]> = {
  "lgbtq-asylum-nigeria": [
    {
      type: "table",
      caption: "Nigerian law on same-sex conduct, as set out in the June 2025 Home Office note",
      headers: ["Law", "What it covers", "Maximum penalty or effect"],
      rows: [
        ["Criminal Code", "Sexual acts between men", "14 years' imprisonment"],
        ["Penal Code (12 northern states)", "Sexual intercourse between men", "14 years' imprisonment and a fine"],
        [
          "Sharia penal codes (Muslims in the 12 northern states)",
          "Same-sex sexual acts between men and between women",
          "Death for men in all 12 states. For women, death in Kano and Katsina, and flogging and up to 6 months' imprisonment in the other 10",
        ],
        [
          "Same-Sex Marriage (Prohibition) Act, in force since 2014",
          "Same-sex marriage or civil union, gay clubs and organisations, and public displays of same-sex affection. Applies to men and women",
          "14 years' imprisonment for entering a same-sex marriage or civil union, and 10 years for the other offences",
        ],
      ],
    },
  ],
  "ipob-biafra": [
    {
      type: "list",
      title: "What the April 2026 Home Office note says about IPOB",
      items: [
        "IPOB is proscribed as a terrorist organisation in Nigeria, which means it is not permitted to hold rallies.",
        "Sources disagree about whether non-violent, low-profile supporters are arrested. Examples from 2024 and 2025 suggest most arrests take place at suspected IPOB or Eastern Security Network camps and hideouts.",
        "Some actual or suspected supporters have been held without charge, sometimes for years and often in inhumane conditions.",
        "Prominent supporters are watched closely, online and offline, but the authorities reportedly lack the resources to track everyone.",
        "Where the person has a well-founded fear of the state, neither state protection nor internal relocation is likely to be available.",
      ],
    },
  ],
  "fgm-gbv": [
    {
      type: "table",
      caption: "Women who have experienced FGM in Nigeria (2018 survey figures quoted in the Home Office note)",
      headers: ["Group", "Share of women"],
      rows: [
        ["All women", "About 20%"],
        ["South East", "35%"],
        ["South West", "30%"],
        ["North East", "6%"],
        ["Yoruba", "34.7%"],
        ["Igbo", "30.7%"],
        ["Hausa", "20%"],
        ["Fulani", "13%"],
      ],
    },
  ],
  "trafficking-juju": [
    {
      type: "steps",
      title: "How traffickers use juju oaths",
      steps: [
        "Before travelling, the person is taken to a shrine. A 2025 report quoted in the Home Office note says this happens to about 90 per cent of girls trafficked to Europe.",
        "A juju priest leads an oath to obey the traffickers, repay the cost of the journey and not go to the authorities.",
        "The person is told that a curse will harm them if they break the oath.",
        "The debt can be very large. One source quoted in the note puts it at about 40,000 euros.",
        "Fear of the oath can last long after someone has escaped, and can make them slow to ask for help or explain what happened.",
      ],
    },
  ],
  "internal-relocation-lagos": [
    {
      type: "table",
      caption: "What the Home Office notes say about relocation, by type of claim",
      headers: ["Who the person fears, or who they are", "Home Office position", "Note"],
      rows: [
        ["Non-state actors or rogue state actors", "Likely to be possible, depending on the threat and the person", "Internal relocation, July 2024"],
        ["LGBT+ people", "Not likely to be viable", "Sexual orientation and gender identity, June 2025"],
        ["The state, because of links to separatist groups", "Not likely to be possible", "Separatist groups, April 2026"],
        ["Women who have been trafficked", "Depends on the individual. Unlikely to be viable for a woman with the vulnerabilities described in HD", "Trafficking of women, October 2026"],
        ["Women and girls who fear FGM", "May be possible to escape a localised threat", "FGM, July 2022"],
        ["Boko Haram or ISWAP", "No current position", "Withdrawn in September 2025"],
      ],
    },
  ],
};

export function getProfileGeoContent(slug: string): ProfileGeoBlock[] {
  return profileGeoContent[slug] ?? [];
}

/* Previous version, replaced on 23 Dec 2026. Several statements did not match the Home Office notes they cited. */
// export const profileGeoContent: Record<string, ProfileGeoBlock[]> = {
//   "lgbtq-asylum-nigeria": [
//     {
//       type: "table",
//       caption: "LGBTQ+ Nigeria legal position summary for UK asylum tribunals",
//       headers: ["Legal framework", "Position", "State protection"],
//       rows: [
//         ["SSMPA 2013 (southern states)", "Up to 14 years imprisonment for same-sex conduct", "Generally unavailable (June 2025 SOGIESC CPIN)"],
//         ["Sharia law (12 northern states)", "Death penalty for same-sex conduct in applicable states", "Not available where Sharia enforced"],
//         ["Non-state persecution", "Family, community, and vigilante violence", "Police often complicit or inactive"],
//         ["Internal relocation", "Lagos/Abuja proposed in refusals", "Not viable where persecution is by the state (EUAA 2026)"],
//       ],
//     },
//   ],
//   "ipob-biafra": [
//     {
//       type: "list",
//       title: "IPOB risk factors for UK asylum tribunals (April 2026 CPIN)",
//       items: [
//         "IPOB proscribed as a terrorist organisation in Nigeria since September 2017",
//         "Members and supporters face arrest risk in South-East states (Abia, Anambra, Ebonyi, Enugu, Imo)",
//         "Diaspora fundraising and activism may be linked to risk on return",
//         "MASSOB and other separatist groups assessed under the same CPIN framework",
//         "State protection limited for proscribed group members outside formal amnesty processes",
//         "Internal relocation to Lagos or Abuja is profile-specific, not automatic",
//       ],
//     },
//   ],
//   "trafficking-juju": [
//     {
//       type: "steps",
//       title: "How juju rituals function in Nigerian trafficking networks",
//       steps: [
//         "Traffickers recruit victims, often from Edo State and Benin City, with promises of work abroad.",
//         "Victims are taken to a spiritual practitioner (juju priest) before departure.",
//         "Blood, hair, or personal items are used in a binding ritual creating fear of supernatural harm if the victim escapes or reports traffickers.",
//         "Debt bondage is layered on top of the ritual obligation, with inflated fees for travel and accommodation.",
//         "Victims who disclose face perceived spiritual consequences, affecting credibility assessments in asylum interviews.",
//         "Expert evidence explains cultural context, reintegration risk, and inadequate state protection for returned victims.",
//       ],
//     },
//   ],
// };
