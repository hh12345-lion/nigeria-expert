export type GlossaryTerm = {
  term: string;
  definition: string;
  link?: string;
};

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: "Actors of Protection",
    definition:
      "State and non-state bodies capable of providing effective protection against persecution, including police, courts, government agencies, and NGOs.",
    link: "/asylum-profiles/actors-of-protection",
  },
  {
    term: "AIR (Asylum Interview Record)",
    definition:
      "The record of the asylum interview conducted by the Home Office, documenting the claimant's account and the interviewing officer's questions.",
  },
  {
    term: "Boko Haram/ISWAP",
    definition:
      "Islamist militant groups operating in North-East Nigeria. ISWAP is the Islamic State West Africa Province splinter faction.",
    link: "/asylum-profiles/boko-haram-northeast",
  },
  {
    // Was "CPIN (Country Policy Information Note)".
    term: "CPIN (Country Policy and Information Note)",
    definition:
      "A note the Home Office publishes for its own decision makers, giving its position on a type of claim and the country information behind it. It does not bind the tribunal.",
    link: "/cpin-country-guidance",
  },
  {
    term: "Country Guidance Case",
    definition:
      "An Upper Tribunal decision designated as providing authoritative guidance on how claims from a particular country should be assessed.",
  },
  {
    term: "COI (Country of Origin Information)",
    definition:
      "Factual information about conditions in a country of origin, used in asylum decision-making and expert reports.",
  },
  {
    term: "FGM (Female Genital Mutilation)",
    definition:
      // "Partial or total removal of external female genitalia for non-medical reasons. Nigeria has among the highest absolute numbers of FGM cases globally.",
      "Partial or total removal of external female genitalia for non-medical reasons. About a fifth of women in Nigeria have experienced it, according to 2018 survey figures quoted by the Home Office.",
    link: "/asylum-profiles/fgm-gbv",
  },
  {
    term: "HJ (Iran) [2010]",
    definition:
      // "Leading UK Supreme Court case establishing that asylum claims based on sexuality must be assessed without requiring the claimant to conceal their identity.",
      "The UK Supreme Court decision, [2010] UKSC 31, that a gay person cannot be refused asylum because they could reasonably be expected to hide their sexuality. If they would live discreetly, the tribunal asks whether fear of persecution is a material reason.",
    link: "/asylum-profiles/lgbtq-asylum-nigeria",
  },
  {
    term: "Home Office Refusal Letter (RFRL)",
    definition:
      "The letter notifying an asylum claimant of the Home Office decision to refuse their claim, setting out reasons for refusal.",
  },
  {
    term: "Humanitarian Protection",
    definition:
      "Leave to remain granted where a person does not qualify as a refugee but faces a real risk of serious harm on return.",
  },
  {
    term: "Immigration Tribunal Practice Direction",
    definition:
      // "Rules governing procedure and evidence in the Immigration and Asylum Chamber, including paragraph 10 on expert evidence duties.",
      "The rules on how appeals are run in the Immigration and Asylum Chamber. In the First-tier Tribunal, expert evidence is covered by section 6 of the Practice Direction of 1 November 2024.",
    link: "/qualifications",
  },
  {
    term: "Internal Relocation Alternative",
    definition:
      "The principle that a claimant may be required to relocate within their country of origin if it is safe and reasonable to do so.",
    link: "/asylum-profiles/internal-relocation-lagos",
  },
  {
    term: "IPOB (Indigenous People of Biafra)",
    definition:
      "Biafran separatist movement proscribed as a terrorist organisation in Nigeria since September 2017.",
    link: "/asylum-profiles/ipob-biafra",
  },
  {
    term: "Juju Rituals",
    definition:
      "Traditional spiritual practices used by Nigerian trafficking networks to bind victims through fear of supernatural consequences.",
    link: "/asylum-profiles/trafficking-juju",
  },
  {
    term: "Legal Aid (Immigration)",
    definition:
      "Public funding for immigration and asylum cases through the Legal Aid Agency, requiring prior authority for expert reports.",
    link: "/how-to-instruct",
  },
  {
    term: "MASSOB",
    definition:
      "Movement for the Actualisation of the Sovereign State of Biafra, a separatist group distinct from IPOB in South-East Nigeria.",
  },
  {
    term: "NRM (National Referral Mechanism)",
    definition:
      "The UK's framework for identifying and supporting victims of modern slavery and human trafficking.",
    // link: "/case-types/trafficking-nrm",
    link: "/asylum-profiles/trafficking-juju",
  },
  {
    term: "Non-State Actor Persecution",
    definition:
      "Harm perpetrated by entities other than the state, such as family, community groups, or criminal networks, where state protection is unavailable.",
  },
  {
    term: "Particular Social Group (PSG)",
    definition:
      "One of the five Refugee Convention grounds for persecution: race, religion, nationality, political opinion, or membership of a particular social group.",
  },
  {
    term: "Refugee Convention 1951",
    definition:
      "The international treaty defining refugee status and the grounds on which persecution must be based for asylum eligibility.",
  },
  {
    term: "SSMPA (Same Sex Marriage Prohibition Act 2013)",
    definition:
      // "Nigerian law criminalising same-sex relationships with up to 14 years imprisonment, with death penalty under Sharia in northern states.",
      "A Nigerian law in force since 2014 that bans same-sex marriage and civil unions, the registration of gay clubs and organisations, and public displays of same-sex affection. Same-sex sexual acts are criminalised separately, under the Criminal Code, the Penal Code and, for Muslims in 12 northern states, sharia law.",
    link: "/asylum-profiles/lgbtq-asylum-nigeria",
  },
  {
    term: "State Protection",
    definition:
      "The availability and effectiveness of protection provided by the state against persecution or serious harm.",
    link: "/asylum-profiles/actors-of-protection",
  },
  {
    term: "Subsidiary Protection (Article 15c)",
    definition:
      // "Protection for persons facing a real risk of serious harm due to indiscriminate violence in situations of international or internal armed conflict.",
      "The European Union term for protection from serious harm, including indiscriminate violence in an armed conflict. In the UK the equivalent is humanitarian protection, under paragraphs 339C and 339CA of the Immigration Rules.",
    link: "/asylum-profiles/boko-haram-northeast",
  },
  {
    term: "Trafficking",
    definition:
      "The recruitment, transportation, or harbouring of persons for exploitation, including sexual exploitation and forced labour.",
    link: "/asylum-profiles/trafficking-juju",
  },
  {
    term: "UNHCR Guidelines",
    definition:
      "Guidance published by the UN Refugee Agency on the interpretation and application of refugee law standards.",
  },
  {
    term: "Upper Tribunal (IAC)",
    definition:
      "The Upper Tribunal Immigration and Asylum Chamber, which hears appeals from the First-tier Tribunal and decides country guidance cases.",
    link: "/case-types/upper-tribunal-nigeria",
  },
  {
    term: "VAPP Act 2015",
    definition:
      // "Violence Against Persons (Prohibition) Act 2015, which prohibits FGM and other forms of gender-based violence in Nigeria.",
      "Violence Against Persons (Prohibition) Act 2015, a federal law that makes FGM and other gender-based violence a crime. It applies in the Federal Capital Territory, and each state has to pass its own version.",
    link: "/asylum-profiles/fgm-gbv",
  },
  {
    term: "Well-Founded Fear",
    definition:
      "The standard for refugee status: a reasonable degree of likelihood that the claimant would face persecution if returned.",
  },
  {
    term: "EUAA (European Union Agency for Asylum)",
    definition:
      // "EU agency publishing country guidance used alongside Home Office CPINs in UK asylum analysis. EUAA Country Guidance Nigeria 2026 published March 2026.",
      "The European Union agency that publishes country guidance for member states. Its guidance on Nigeria was updated in March 2026. It does not bind UK tribunals.",
    link: "/cpin-country-guidance",
  },
  {
    term: "Separatist Groups (South-East Nigeria)",
    definition:
      "Home Office CPIN topic covering IPOB, MASSOB, and other separatist movements in Nigeria's South-East. Updated April 2026.",
    link: "/asylum-profiles/ipob-biafra",
  },
];
