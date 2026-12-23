import type { FAQ } from "@/lib/schema";

export type ProfileSection = {
  heading: string;
  content: string[];
  bullets?: string[];
};

export type AsylumProfile = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  content: string[];
  /** Longer sections shown after the introduction and any table. */
  sections?: ProfileSection[];
  /** id of the matching Home Office note in data/cpin-data.ts */
  cpinId?: string;
  faqs: FAQ[];
  relatedCaseTypes: string[];
};

/**
 * Statements about Home Office policy come from the current notes on GOV.UK, last read on the date in
 * CPIN_CHECKED (data/cpin-data.ts). Check them again whenever a note is updated.
 * The text these pages carried before is kept at the bottom of this file.
 */
export const asylumProfiles: AsylumProfile[] = [
  {
    slug: "lgbtq-asylum-nigeria",
    title: "LGBTQ+ Asylum Nigeria",
    metaTitle: "LGBTQ+ Asylum Nigeria: Country Expert Reports",
    metaDescription:
      "Country expert reports for LGBTQ+ asylum claims from Nigeria: the criminal law, the June 2025 Home Office note, risk, protection and internal relocation.",
    h1: "LGBTQ+ Asylum Nigeria Country Expert Reports",
    cpinId: "sogiesc",
    content: [
      "Nigerian law criminalises same-sex conduct, and the Home Office accepts that LGBT+ people are likely to face a real risk of persecution or serious harm in Nigeria. Its June 2025 note adds that protection is not likely to be available, and that moving to another part of the country is not likely to be viable.",
      "These appeals therefore tend to turn on the individual. The tribunal has to decide whether it accepts the person's sexual orientation or gender identity, how they would live on return, and who would be a threat to them. A country expert helps with the last two questions, and with whether the account fits what is known about that place and time.",
    ],
    sections: [
      {
        heading: "What happens in practice",
        content: [
          "Few cases reach the ordinary courts. The June 2025 note says non-governmental organisations record tens of cases a year in which people are arrested, and that the police release many of them after extorting money. No convictions under the Same-Sex Marriage (Prohibition) Act have reportedly been secured since it came into force in 2014, although state courts have reportedly convicted people under the Penal Code.",
          "The same note records beatings, blackmail, sexual assault and torture by the police, and mob violence, extortion and kidnapping by others. Sharia courts have imposed at least four death sentences since 2022, with no evidence that they have been carried out. An expert can explain why a low number of convictions does not settle the question of risk.",
        ],
      },
      {
        heading: "How HJ (Iran) applies",
        content: [
          "In HJ (Iran) v Secretary of State for the Home Department [2010] UKSC 31, the Supreme Court rejected the idea that a gay person could be returned because they could reasonably be expected to hide their sexuality.",
          "If someone would live discreetly on return, the tribunal asks why. A person can still qualify for protection where fear of persecution is a material reason. The position is different where the only reason is family or social disapproval. The Home Office note takes the same starting point for people who are not open about their sexuality or gender identity.",
        ],
      },
      {
        heading: "What a report covers",
        content: ["The questions depend on the refusal letter and the letter of instruction. They often include:"],
        bullets: [
          "the law that applies in the person's home state, and how it is enforced there",
          "how the police, the hisbah (religious police), family and community treat people in the same position",
          "whether the events described fit what is known about that place and date",
          "whether anyone could offer effective protection",
          "whether life in Lagos, Abuja or another city would remove the risk",
          "what has changed since 15 April 2025, when research for the Home Office note stopped",
        ],
      },
    ],
    faqs: [
      {
        question: "What does the Home Office note on LGBTQ+ people in Nigeria say?",
        answer:
          "The June 2025 note says LGBT+ people are likely to face a real risk of persecution or serious harm from the state, from others, or from both. It says protection is not likely to be available, internal relocation is not likely to be viable, and a refused claim is not likely to be certified as clearly unfounded. Each case still has to be decided on its own facts.",
      },
      {
        question: "Can LGBTQ+ Nigerians relocate to Lagos or Abuja?",
        answer:
          "The Home Office's own position is that internal relocation is unlikely to be viable, because official and social hostility is widespread across the country. If a refusal letter suggests relocation, an expert can address the city proposed and the person's circumstances.",
      },
      {
        question: "Can an expert say whether the claimant is gay?",
        answer:
          "No. That is a finding for the tribunal. A country expert can say whether the account is consistent with conditions in Nigeria at the time and what the person would be likely to face on return.",
      },
    ],
    // Merged into this page on 23 Dec 2026: "lgbtq-asylum-nigeria" (now a redirect).
    relatedCaseTypes: ["asylum-appeal-ftt", "upper-tribunal-nigeria", "fresh-claims-nigeria"],
  },
  {
    slug: "ipob-biafra",
    title: "IPOB & Biafra Separatists",
    metaTitle: "IPOB & Biafra Asylum Claims: Country Expert Reports",
    metaDescription:
      "Country expert reports for IPOB and Biafra asylum claims: what the April 2026 Home Office note says on risk, UK activity, protection and relocation.",
    h1: "IPOB & Biafra Separatist Country Expert Reports",
    cpinId: "ipob-separatist",
    content: [
      "The Indigenous People of Biafra (IPOB) has been a proscribed terrorist organisation in Nigeria since 2017. The April 2026 Home Office note does not accept that every member or supporter is at risk. It says people who are fleeing prosecution for a criminal offence are generally not refugees. Where someone is likely to face disproportionate or discriminatory punishment, torture, or detention in degrading or inhuman conditions, it says that treatment is likely to amount to persecution.",
      "These appeals often turn on detail: which group or faction the person was linked to, what they did, who would know about it, and how they would be treated if detained. That is where country expert evidence is most useful.",
    ],
    sections: [
      {
        heading: "What is IPOB?",
        content: [
          "IPOB stands for the Indigenous People of Biafra, a movement seeking an independent Biafra in south-eastern Nigeria. Its leader, Nnamdi Kanu, was convicted of terrorism and other offences on 20 November 2025 and given life sentences.",
          "The movement split after Kanu's arrest in 2021. The Directorate of State faction recognises Kanu as leader. The Biafra Republic Government in Exile, also known as Autopilot, was formed in 2022 by Simon Ekpa, who was based in Finland. The Eastern Security Network, set up in 2020, is IPOB's armed wing. MASSOB is a separate group that has become less active.",
        ],
      },
      {
        heading: "Does activity in the UK create a risk on return?",
        content: [
          "The Home Office position is that a person who has been active for a pro-Biafra group outside Nigeria is unlikely to be at risk on return. Its note found some evidence that Nigeria monitors members of the diaspora, but no specific information that it monitors supporters in the UK.",
          "The note refers to limited evidence from 2022 that returning separatists might face indiscriminate arrest, including IPOB's own statement about arrests at Lagos and Abuja airports. It found nothing more recent. A report that relies on this point needs to deal with the age and source of that evidence.",
          "The note says each case must be decided on its facts, and lists what to weigh:",
        ],
        bullets: [
          "the legal status and activities of the group, and whether the government monitors it",
          "the person's profile and political activity, including online, and the documents that support it",
          "whether they would want to carry on their activism in Nigeria, and if not, why not",
          "how they have been treated in the past",
          "any evidence that their UK activity has come to the attention of Nigerian security agencies",
        ],
      },
      {
        heading: "What a report covers",
        content: ["The questions depend on the refusal letter and the letter of instruction. They often include:"],
        bullets: [
          "the person's faction, role and visibility, and what those would mean to the authorities",
          "whether the events described fit what is known about that place and date",
          "how suspected members are treated in detention, including how long they are held without charge",
          "how far online or UK activity is likely to be known",
          "what has happened since 27 January 2026, when research for the Home Office note stopped",
        ],
      },
    ],
    faqs: [
      {
        question: "What risk do IPOB members face on return to Nigeria?",
        answer:
          "It depends on the person. The April 2026 Home Office note says someone fleeing prosecution for a criminal offence is generally not a refugee, but that disproportionate or discriminatory punishment, torture, or detention in degrading or inhuman conditions is likely to amount to persecution. It also says its sources disagree about whether non-violent, low-profile supporters are arrested.",
      },
      {
        question: "Does UK-based IPOB activity create a risk on return?",
        answer:
          "Not by itself, in the Home Office's view. The April 2026 note says someone active only outside Nigeria is unlikely to be at risk, but that each case depends on its facts, including the person's profile and any evidence that Nigerian agencies know about their activity.",
      },
      {
        question: "Does the Home Office treat MASSOB differently from IPOB?",
        answer:
          "Yes. The April 2026 note says actual or perceived MASSOB supporters are unlikely to face a real risk from the state. MASSOB is banned, but the note says the evidence suggests it is not proscribed as a terrorist organisation, and that it has become less active.",
      },
    ],
    // Merged into this page on 23 Dec 2026: "ipob-biafra-asylum" (now a redirect).
    relatedCaseTypes: ["asylum-appeal-ftt", "fresh-claims-nigeria", "upper-tribunal-nigeria"],
  },
  {
    slug: "boko-haram-northeast",
    title: "Boko Haram & ISWAP North-East",
    metaTitle: "Boko Haram & ISWAP Nigeria: Country Expert Reports",
    metaDescription:
      "Country expert reports on Boko Haram and ISWAP in North-East Nigeria. The Home Office withdrew its note in September 2025 and has no plans to update it.",
    h1: "Boko Haram & ISWAP Country Expert Reports | North-East Nigeria",
    content: [
      "There is no current Home Office note on Boko Haram or ISWAP. The July 2021 note on Islamist extremist groups in North East Nigeria was removed on 18 September 2025, and the Home Office said it had no plans to maintain or update it. A refusal letter that relies on the 2021 note is relying on withdrawn guidance.",
      "That leaves more for the tribunal to decide on the evidence put before it, and makes up-to-date country evidence more important in these appeals.",
    ],
    sections: [
      {
        heading: "What the remaining notes say",
        content: [
          "The August 2024 note on actors of protection says there are pockets of the North East under the de facto control of extremist groups, where the security forces have little or no reach. It says protection is likely to be difficult to access in areas of armed conflict.",
          "It also cites research from 2024 on the split between the two groups. In October 2023 the JAS faction of Boko Haram attacked Islamic State West Africa Province (ISWAP) and took many of the Lake Chad islands it had held, while ISWAP kept control of the mainland nearby. This picture changes quickly, so the date of any source matters.",
        ],
      },
      {
        heading: "Which protection rules apply",
        content: [
          "Someone who is targeted because of their religion, their opinions or another Refugee Convention reason may have an asylum claim. Where the fear is of indiscriminate violence in an armed conflict, the claim is for humanitarian protection under paragraphs 339C and 339CA(iv) of the Immigration Rules. Older material may call this subsidiary protection under Article 15(c), which is the European Union term.",
        ],
      },
      {
        heading: "What a report covers",
        content: ["The questions depend on the refusal letter and the letter of instruction. They often include:"],
        bullets: [
          "who controlled the person's home area at the relevant dates, and who controls it now",
          "whether the events described fit what is known about that place and date",
          "whether the person would be targeted individually, and by whom",
          "the level of violence that civilians face there",
          "whether the state could protect them, or whether they could live safely elsewhere in Nigeria",
        ],
      },
    ],
    faqs: [
      {
        question: "Is there a Home Office CPIN on Boko Haram?",
        answer:
          "Not any more. The July 2021 note on Islamist extremist groups in North East Nigeria was removed from GOV.UK on 18 September 2025, and the Home Office said it had no plans to maintain or update it.",
      },
      {
        question: "Can someone who fears Boko Haram relocate within Nigeria?",
        answer:
          "The July 2024 note on internal relocation says people who fear non-state groups can often move, particularly to larger cities. For people who fear Islamist groups in the north-east, though, it refers readers to a separate note that has since been withdrawn. The answer has to come from evidence about the person and the area proposed.",
      },
    ],
    relatedCaseTypes: ["asylum-appeal-ftt", "upper-tribunal-nigeria", "deportation-removal-nigeria"],
  },
  {
    slug: "fgm-gbv",
    title: "FGM & Gender-Based Violence",
    metaTitle: "FGM Asylum Claims from Nigeria: Country Expert Reports",
    metaDescription:
      "Country expert reports for FGM asylum claims from Nigeria: prevalence by region and ethnic group, state protection, relocation and daughters at risk.",
    h1: "FGM & Gender-Based Violence Country Expert Reports | Nigeria",
    cpinId: "fgm",
    content: [
      "Whether a woman or girl is at real risk of female genital mutilation (FGM) in Nigeria depends far more on her family, ethnic group, home area and age than on national figures. The Home Office note lists those factors and says each claim must be considered on its facts.",
      "That note dates from July 2022, which makes it the oldest of the current Nigeria notes, and most of its prevalence figures come from a 2018 survey. A country expert can add later evidence and explain what it means for the family and community concerned.",
    ],
    sections: [
      {
        heading: "Is FGM illegal, and is the law enforced?",
        content: [
          "FGM is a crime under the federal Violence Against Persons (Prohibition) Act 2015, but that Act applies only in the Federal Capital Territory. Each state has to pass its own law, and 19 of the 36 had done so when the note was written.",
          "The Home Office position is that the state is generally willing or able to provide protection. The note also says the police are reported to treat FGM as a family or community matter, that shelters are generally inadequate, and that one source found no prosecutions or convictions between June 2018 and March 2021. It says protection is limited in Borno, Adamawa, Yobe, Plateau, Benue, Nasarawa, Taraba and Zamfara in particular.",
          "On relocation, the note says a woman, girl or family may be able to move to escape a localised threat. It depends on their background, their circumstances and the support they would have in the new place.",
        ],
      },
      {
        heading: "Claims about a daughter at risk",
        content: [
          "Some claims are brought by a parent who fears for a daughter. The note treats the mother's own experience of FGM as particularly relevant, together with practice in the extended family and local community. It also says most women who have undergone FGM did so before the age of five, which affects how urgent the risk may be.",
          "Pressure or stigma aimed at a parent who refuses is, in the Home Office's view, unlikely to amount to persecution in general. The risk to the child still has to be assessed.",
        ],
      },
      {
        heading: "Other gender-based violence",
        content: [
          "Some claims combine FGM with domestic violence, forced marriage or trafficking. There is no current Home Office note on gender-based violence in Nigeria. The earlier guidance on women fearing gender-based harm was removed in September 2019, so these points rely on other country evidence.",
        ],
      },
      {
        heading: "What a report covers",
        content: ["The questions depend on the refusal letter and the letter of instruction. They often include:"],
        bullets: [
          "how common FGM is in the family's ethnic group and home area, and at what age it is usually carried out",
          "how much influence relatives and community leaders would have over the decision",
          "whether that state has its own law, and how the police there respond in practice",
          "whether the family could live safely elsewhere, and with what support",
        ],
      },
    ],
    faqs: [
      {
        question: "How common is FGM in Nigeria?",
        answer:
          "About a fifth of women have experienced it, according to the 2018 survey figures in the Home Office note. Rates were highest in the South East (35%) and South West (30%) and lowest in the North East (6%). They also varied widely between ethnic groups.",
      },
      {
        question: "Is FGM illegal everywhere in Nigeria?",
        answer:
          "No single law covers the whole country. The federal Act of 2015 applies in the Federal Capital Territory, and each state has to pass its own version. The July 2022 Home Office note counted 19 states that had made FGM illegal, so the current position in the family's home state should be checked.",
      },
      {
        question: "What evidence does an expert provide in a daughter-at-risk case?",
        answer:
          "An expert can address practice in the family's ethnic group and home area, the age at which girls are usually cut, the influence of the extended family, how the authorities respond in that state, and whether the family could live safely somewhere else.",
      },
    ],
    // Merged into this page on 23 Dec 2026: "fgm-asylum" (now a redirect).
    relatedCaseTypes: ["asylum-appeal-ftt", "fresh-claims-nigeria"],
  },
  {
    slug: "trafficking-juju",
    title: "Trafficking & Juju Rituals",
    metaTitle: "Trafficking & Juju Asylum Claims: Nigeria Expert Reports",
    metaDescription:
      "Country expert reports on trafficking and juju oaths in Nigeria: the October 2026 Home Office note, HD country guidance, re-trafficking and protection.",
    h1: "Trafficking & Juju Ritual Country Expert Reports | Nigeria",
    cpinId: "trafficking",
    content: [
      "Traffickers in Nigeria use juju oaths, alongside debt and threats, to control women taken abroad. The Home Office replaced its note on the trafficking of women in October 2026 and published it on 18 November, so earlier reports and refusal letters may rely on text that is no longer current.",
      "The new note does not treat past trafficking as enough, by itself, to show a risk on return. It looks at the woman's own circumstances, following the country guidance case HD (Trafficked women) Nigeria CG [2016] UKUT 454 (IAC).",
    ],
    sections: [
      {
        heading: "What the October 2026 note says",
        content: [
          "On protection, the note says a trafficked woman is generally likely to be able to get help from the state, but that how well this works remains uneven. It points to corruption, official complicity, underfunding, weak identification of victims and limited shelter space.",
          "On relocation, it follows HD. For a woman with vulnerabilities that point to a real risk of being trafficked again, moving elsewhere in Nigeria is unlikely to be a viable alternative.",
          "On risk, it says these factors, among others, may make a woman more vulnerable:",
        ],
        bullets: [
          "money still owed to traffickers or to others who paid for the journey",
          "earlier threats from traffickers, or family or community involvement in the trafficking",
          "no supportive family willing to take her back, or rejection and stigma",
          "poverty, little education or few work skills",
          "mental health conditions or trauma from being trafficked",
          "poor access to support with resettling",
        ],
      },
      {
        heading: "The Oba of Benin's 2018 declaration",
        content: [
          "In 2018 the Oba of Benin, who has moral authority over juju priests in Edo State, cursed human trafficking and declared earlier juju oaths void. The note records that the effect of this has faded, and that some traffickers from outside Edo State did not believe it applied to them. An expert can explain how far the declaration still matters in a particular case.",
        ],
      },
      {
        heading: "Trafficking decisions and asylum appeals",
        content: [
          "The National Referral Mechanism (NRM) is the UK's system for identifying and supporting victims of trafficking. An asylum appeal asks a different question, which is what would happen on return. A country report can be relevant to both, for example by explaining how an oath works and why someone might be slow to disclose it, but it does not decide whether the account is true.",
        ],
      },
      {
        heading: "What a report covers",
        content: ["The questions depend on the refusal letter and the letter of instruction. They often include:"],
        bullets: [
          "how the recruitment, oath and debt described compare with known practice",
          "whether traffickers or relatives would still have an interest in the person",
          "what shelter and support exist in the place of return, and for how long",
          "how the person's health, education and family situation affect the risk of being trafficked again",
          "whether relocation is realistic, applying the approach in HD",
        ],
      },
    ],
    faqs: [
      {
        question: "What is juju and how is it used in Nigerian trafficking?",
        answer:
          "Juju is a traditional spiritual practice. Some traffickers exploit it by taking victims to a priest, who has them swear to obey, to repay the cost of the journey and not to go to the authorities. Fear of what will happen if the oath is broken can stop people escaping or asking for help.",
      },
      {
        question: "What is the risk for trafficked women who return to Nigeria?",
        answer:
          "The October 2026 Home Office note says having been trafficked before is generally not enough on its own to show a real risk of persecution or re-trafficking. A woman may still be at risk because of her particular circumstances, such as an unpaid debt, no supportive family, poverty or poor mental health.",
      },
      {
        question: "Which country guidance case applies?",
        answer:
          "HD (Trafficked women) Nigeria CG [2016] UKUT 454 (IAC). The October 2026 note says there are not very strong grounds, supported by cogent evidence, to depart from its findings.",
      },
    ],
    // Merged into this page on 23 Dec 2026: "trafficking-nrm" (now a redirect).
    relatedCaseTypes: ["asylum-appeal-ftt", "deportation-removal-nigeria", "fresh-claims-nigeria"],
  },
  {
    slug: "actors-of-protection",
    title: "Actors of Protection",
    metaTitle: "Actors of Protection in Nigeria: Country Expert Reports",
    metaDescription:
      "What the August 2024 Home Office note says about state protection in Nigeria, where it accepts limits, and how country expert evidence can test it.",
    h1: "Actors of Protection in Nigeria: Expert Witness Analysis UK",
    cpinId: "actors-of-protection",
    content: [
      "The August 2024 Home Office note says that, in general, the Nigerian state is both willing and able to protect people from non-state actors, including rogue state actors. It is for the person claiming asylum to show otherwise.",
      "The note also sets out where that general position may not hold. Those exceptions are where expert evidence is most often needed.",
    ],
    sections: [
      {
        heading: "Where the notes accept limits",
        content: ["Across the current notes, the Home Office accepts that protection may be missing or harder to get for:"],
        bullets: [
          "people who fear a member of a vigilante group, whom the state may be unwilling to protect them from",
          "people living in areas of armed conflict, or areas under the de facto control of criminal gangs",
          "women, people without money, and members of certain groups",
          "LGBT+ people, for whom the June 2025 note says protection is not likely to be available",
          "people with a well-founded fear of the state itself because of links to separatist groups",
        ],
      },
      {
        heading: "How protection works in practice",
        content: [
          "The note describes a police force that is poorly paid, short of equipment and training, and widely seen as corrupt. There is about one officer for every 600 people, against a United Nations recommendation of one for every 450, and significant numbers are assigned to protect wealthy individuals. Response to crime is described as variable and often slow.",
          "It says the courts have some independence but are affected by political interference, underfunding and high costs. Officers responsible for abuses are rarely held to account, and nobody had been held accountable for abuses during the 2020 #EndSARS protests when the note was written.",
        ],
      },
      {
        heading: "The legal test",
        content: [
          "Protection does not have to be perfect. Under Horvath v Secretary of State for the Home Department [2000] UKHL 37, the state is not required to guarantee protection against every act of persecution. The question is whether the protection available is sufficient.",
          "That is a decision for the tribunal. An expert can explain how the system would respond to someone in that person's position, in that part of the country.",
        ],
      },
      {
        heading: "What a report covers",
        content: ["The questions depend on the refusal letter and the letter of instruction. They often include:"],
        bullets: [
          "which authority would be responsible, and whether it operates in that area",
          "how the police there deal with this kind of complaint",
          "whether the person's sex, income, ethnic group or profile would affect the response",
          "whether the people feared have influence with the authorities",
          "what has changed since July 2024, when research for the note stopped",
        ],
      },
    ],
    faqs: [
      {
        question: "Can the Nigerian state protect people who return?",
        answer:
          "The Home Office's general position, in its August 2024 note, is that the state is willing and able to protect people from non-state actors. It accepts exceptions, including fear of a vigilante group member, areas of armed conflict and areas controlled by criminal gangs, and says protection may be harder for women and people without money to access.",
      },
      {
        question: "What does the note say about the Nigerian police?",
        answer:
          "It describes the Nigerian Police Force as the main law enforcement agency, with about 370,000 officers. It also reports low pay, poor equipment, commonplace corruption and a variable, often slow response to crime.",
      },
    ],
    relatedCaseTypes: ["asylum-appeal-ftt", "upper-tribunal-nigeria", "deportation-removal-nigeria"],
  },
  {
    slug: "internal-relocation-lagos",
    title: "Internal Relocation Lagos & Abuja",
    metaTitle: "Internal Relocation in Nigeria: Country Expert Reports",
    metaDescription:
      "When the Home Office says someone can relocate to Lagos or Abuja, who that is harder for, and how country expert evidence addresses what is reasonable.",
    h1: "Internal Relocation in Nigeria: Lagos & Abuja Expert Witness Analysis UK",
    cpinId: "internal-relocation",
    content: [
      "The July 2024 Home Office note says someone who fears non-state actors, or rogue state actors, is likely to be able to move to another part of Nigeria, particularly a larger city such as Lagos or Abuja. It says this depends on the nature of the threat and on the person's circumstances.",
      "The note is also clear about who has to show what. The person must establish a well-founded fear of persecution or a real risk of serious harm. Decision makers must then demonstrate that relocating is reasonable, or not unduly harsh, for that person.",
    ],
    sections: [
      {
        heading: "Who may find it harder to relocate",
        content: [
          "The note says relocation may be more difficult for single women, elderly people, and people whose ethnic group does not traditionally live in the area, unless they have support networks there. It adds that official discrimination is less likely in Abuja and Lagos, which have mixed populations.",
          "It also describes the practical obstacles. Around half or more of people in urban areas rent their homes, rents are rising sharply, and some women report that landlords prefer to let to men. Many people work in the informal economy, and support for people who are elderly, sick or out of work usually comes from the family rather than the state.",
        ],
      },
      {
        heading: "What a report covers",
        content: ["The questions depend on the refusal letter and the letter of instruction. They often include:"],
        bullets: [
          "whether the people feared could find the person in the place proposed",
          "housing, living costs and work open to someone with that background",
          "the health care, schooling or other support the person or their family needs",
          "how language, religion and ethnic group would affect daily life there",
          "whether they have relatives or a community they could realistically rely on",
        ],
      },
    ],
    faqs: [
      {
        question: "Can LGBTQ+ Nigerians relocate to Lagos or Abuja?",
        answer:
          "The Home Office's June 2025 note says internal relocation is unlikely to be viable for LGBT+ people who have a well-founded fear, because hostility and discrimination are widespread across Nigeria.",
      },
      {
        question: "Who has to show that relocation is reasonable?",
        answer:
          "The July 2024 note says decision makers must demonstrate that internal relocation is reasonable, or not unduly harsh, having regard to the person's individual circumstances.",
      },
      {
        question: 'What does "unduly harsh" mean in practice?',
        answer:
          "Safety is only the first question. The tribunal also looks at whether it is reasonable to expect that person to live in the place proposed, given their health, family, work prospects, housing and support. An expert can describe the conditions they would meet.",
      },
    ],
    relatedCaseTypes: ["asylum-appeal-ftt", "upper-tribunal-nigeria", "deportation-removal-nigeria"],
  },
  {
    slug: "political-persecution",
    title: "Political Persecution",
    metaTitle: "Political Persecution in Nigeria: Country Expert Reports",
    metaDescription:
      "Country expert reports for political asylum claims from Nigeria: journalists, activists, opposition members and protesters, and how risk is assessed.",
    h1: "Political Persecution in Nigeria: Country Expert Reports",
    content: [
      "There is no current Home Office note dedicated to political opponents, journalists or activists in Nigeria. The closest are the August 2024 note on actors of protection and, for claims linked to Biafra, the April 2026 note on separatist groups.",
      "The 2024 note records excessive force against protesters, arbitrary arrest and detention, and says nobody had been held accountable for abuses during the 2020 #EndSARS protests. The 2026 note says journalists reporting on separatist violence have been harassed and arrested.",
    ],
    sections: [
      {
        heading: "What a report covers",
        content: [
          "Risk depends on what the person did, how visible it was and which authority took an interest. The questions often include:",
        ],
        bullets: [
          "the person's role, public statements, social media activity and membership of any party or group",
          "whether the events described fit what is known about that place and date",
          "whether the threat comes from federal agencies, state officials or local political rivals",
          "whether the people feared have reach beyond the home state",
          "how others with a similar profile have been treated recently",
        ],
      },
    ],
    faqs: [
      {
        question: "Is there a Home Office CPIN on political persecution in Nigeria?",
        answer:
          "No, not a dedicated one. The August 2024 note on actors of protection covers the conduct of the security forces, and the April 2026 note covers separatist groups in the South-East. Other political claims rely on wider country evidence.",
      },
      {
        question: "Is political persecution in Nigeria limited to specific regions?",
        answer:
          "Not necessarily. Some claims concern federal agencies and others concern state or local politics. Where the threat is local, the tribunal is likely to ask whether the person could live safely elsewhere in Nigeria, so a report should say how far the threat reaches.",
      },
    ],
    relatedCaseTypes: ["asylum-appeal-ftt", "fresh-claims-nigeria", "deportation-removal-nigeria"],
  },
];

export function getAsylumProfile(slug: string): AsylumProfile | undefined {
  return asylumProfiles.find((p) => p.slug === slug);
}

/* Previous version, replaced on 23 Dec 2026. Several statements did not match the Home Office notes they cited. */
// export const asylumProfiles: AsylumProfile[] = [
//   {
//     slug: "lgbtq-asylum-nigeria",
//     title: "LGBTQ+ Asylum Nigeria",
//     metaTitle: "LGBTQ+ Asylum Nigeria Country Expert Reports | SSMPA & SOGIESC CPIN",
//     metaDescription:
//       "LGBTQ+ asylum Nigeria expert witness for immigration tribunals. SSMPA 2013, Sharia law, June 2025 SOGIESC CPIN, HJ (Iran) standard, and state protection analysis.",
//     h1: "LGBTQ+ Asylum Nigeria Country Expert Reports",
//     content: [
//       "Nigeria's Same Sex Marriage (Prohibition) Act 2013 (SSMPA) criminalises same-sex relationships with up to 14 years imprisonment in southern states. In 12 northern states, Sharia law applies, carrying the death penalty for same-sex conduct. Social attitudes remain deeply hostile, and LGBTQ+ individuals face violence from family, community members, and vigilante groups as well as from state actors including police and the judicial system.",
//       "The June 2025 updated Home Office CPIN on sexual orientation, gender identity and expression, and sex characteristics (SOGIESC) in Nigeria confirms that state protection is generally unavailable for LGBTQ+ individuals. Expert witnesses assess whether the appellant's specific profile creates a real risk that goes beyond the general CPIN position, applying the HJ (Iran) [2010] UKSC 31 standard on sexuality and the well-founded fear test under the Refugee Convention 1951.",
//       "The EUAA Country Guidance Nigeria 2026, published March 2026, reinforces that internal relocation to Lagos or Abuja is not viable for LGBTQ+ Nigerians where persecution is by the state, because SSMPA enforcement applies nationwide. Expert reports address criminalisation frameworks, enforcement practice, family and community violence, NGO protection availability, and the impossibility of internal protection for this profile.",
//     ],
//     faqs: [
//       {
//         question: "What is the legal position for LGBTQ+ people in Nigeria?",
//         answer:
//           "Nigeria's Same Sex Marriage (Prohibition) Act 2013 criminalises same-sex relationships with up to 14 years imprisonment in southern states and death penalty under Sharia law in 12 northern states. The June 2025 updated CPIN on SOGIESC confirms that state protection is generally unavailable for LGBTQ+ individuals in Nigeria. Expert witnesses assess the individual appellant's profile against current country conditions and the HJ (Iran) [2010] standard.",
//       },
//       {
//         question: "What does the SOGIESC CPIN on Nigeria say?",
//         answer:
//           "The June 2025 CPIN on sexual orientation, gender identity and expression, and sex characteristics in Nigeria confirms that LGBTQ+ individuals face serious risk from both state actors (police, judicial system) and non-state actors (family, community, vigilante groups). Expert witnesses provide independent analysis of whether the appellant's specific profile creates a real risk that goes beyond the general CPIN position.",
//       },
//     ],
//     relatedCaseTypes: ["lgbtq-asylum-nigeria", "asylum-appeal-ftt", "upper-tribunal-nigeria"],
//   },
//   {
//     slug: "ipob-biafra",
//     title: "IPOB & Biafra Separatists",
//     metaTitle: "IPOB & Biafra Country Expert Reports | April 2026 CPIN South-East Nigeria",
//     metaDescription:
//       "IPOB and Biafra separatist expert witness for UK asylum tribunals. Proscription, arrest risk, diaspora activity, and April 2026 CPIN on separatist groups South-East.",
//     h1: "IPOB & Biafra Separatist Country Expert Reports",
//     content: [
//       "The Indigenous People of Biafra (IPOB) was proscribed as a terrorist organisation by the Nigerian government in September 2017. Since proscription, members, supporters, and associates face real risk of arrest and detention by Nigerian security forces, including the Department of State Services (DSS) and the Nigerian Army. The April 2026 updated Home Office CPIN on separatist groups in South-East Nigeria confirms this risk and distinguishes between high-profile and low-profile membership.",
//       "UK diaspora IPOB activity creates additional risk on return. The April 2026 CPIN confirms that individuals with no prior IPOB profile in Nigeria have been arrested at airports for expressing IPOB views, including those whose only connection to the movement is through UK-based demonstrations, online activity, or leadership roles. Expert witnesses assess whether the appellant's UK-based activity would bring them to the attention of Nigerian authorities.",
//       "Expert reports address the appellant's individual profile against current conditions in South-East Nigeria, including Imo, Anambra, Abia, Enugu, and Ebonyi states. Reports cite the April 2026 CPIN, EUAA 2026 guidance, and field research on enforcement patterns, detention conditions, and the distinction between IPOB, MASSOB, and other separatist groups in the region.",
//     ],
//     faqs: [
//       {
//         question: "What risk do IPOB members face on return to Nigeria?",
//         answer:
//           "Since IPOB's proscription as a terrorist organisation in September 2017, members, supporters, and associates face real risk of arrest and detention by Nigerian security forces. The April 2026 updated CPIN on separatist groups in South-East Nigeria confirms this risk. Expert witnesses assess the individual's profile, including diaspora activity, against current conditions on the ground.",
//       },
//       {
//         question: "Does UK-based IPOB activity create a risk on return?",
//         answer:
//           "Yes. The April 2026 CPIN confirms that individuals with no prior IPOB profile in Nigeria have been arrested at airports for expressing IPOB views. Expert witnesses assess whether the appellant's UK-based activity (demonstrations, online activity, leadership roles) would bring them to the attention of Nigerian authorities.",
//       },
//     ],
//     relatedCaseTypes: ["ipob-biafra-asylum", "asylum-appeal-ftt", "fresh-claims-nigeria"],
//   },
//   {
//     slug: "boko-haram-northeast",
//     title: "Boko Haram & ISWAP North-East",
//     metaTitle: "Boko Haram & ISWAP Country Expert Reports | North-East Nigeria",
//     metaDescription:
//       "Boko Haram and ISWAP expert witness for UK asylum tribunals. North-East Nigeria security situation, subsidiary protection Article 15(c), and EUAA 2026 guidance.",
//     h1: "Boko Haram & ISWAP Country Expert Reports | North-East Nigeria",
//     content: [
//       "Boko Haram and its splinter faction Islamic State West Africa Province (ISWAP) maintain operational presence across North-East Nigeria, including Borno, Yobe, and Adamawa states. As of 2025 to 2026, Boko Haram's JAS faction has launched major offensives against ISWAP, recapturing significant territory in the Lake Chad Basin islands. Both factions target groups not compliant with their ideology.",
//       "Groups at risk include women in education or employment, LGBTQ+ individuals, Christians in affected areas, and those perceived as government collaborators. Subsidiary protection under Article 15(c) of the Qualification Directive may apply where there is a serious and individual threat by reason of indiscriminate violence. The EUAA 2026 country guidance confirms that state protection is generally unavailable in North-Eastern states where Boko Haram operates.",
//       "Expert witnesses provide current, case-specific analysis of the security situation and risk to individuals from affected areas. Reports address territorial control, faction dynamics between JAS and ISWAP, civilian targeting patterns, and the feasibility of internal relocation within or outside the North-East for the specific appellant profile.",
//     ],
//     faqs: [
//       {
//         question: "Who is at risk from Boko Haram and ISWAP in Nigeria?",
//         answer:
//           "Boko Haram and ISWAP target groups not compliant with their ideology, including women in education or work, LGBTQ+ individuals, Christians in affected areas, and those perceived as government collaborators. The EUAA 2026 country guidance confirms that state protection is generally unavailable in North-Eastern states where Boko Haram operates.",
//       },
//       {
//         question: "What is the current security situation in North-East Nigeria?",
//         answer:
//           "As of 2025 to 2026, Boko Haram's JAS faction has launched major offensives against ISWAP, recapturing significant territory in the Lake Chad Basin islands. Both factions maintain presence in North-East Nigeria. Expert witnesses provide current, case-specific analysis of the security situation and risk to individuals from affected areas.",
//       },
//     ],
//     relatedCaseTypes: ["asylum-appeal-ftt", "upper-tribunal-nigeria", "deportation-removal-nigeria"],
//   },
//   {
//     slug: "fgm-gbv",
//     title: "FGM & Gender-Based Violence",
//     metaTitle: "FGM Country Expert Reports | Nigeria Gender-Based Violence Asylum",
//     metaDescription:
//       "FGM and gender-based violence expert witness for UK asylum tribunals. Nigeria prevalence, VAPP Act 2015, daughter-at-risk claims, and state protection analysis.",
//     h1: "FGM & Gender-Based Violence Country Expert Reports | Nigeria",
//     content: [
//       "Nigeria has one of the highest absolute numbers of women and girls who have undergone female genital mutilation (FGM) globally, with significant variation by state and ethnic group. While FGM is prohibited under the Violence Against Persons (Prohibition) Act 2015 (VAPP Act), enforcement is inconsistent and state protection is generally inadequate in areas where FGM is practised.",
//       "Expert witnesses provide community-specific and state-specific analysis of FGM risk and state protection availability. In daughter-at-risk claims, the expert assesses prevalence in the specific ethnic group and state, whether the extended family has indicated intent, whether state protection is realistically available, and whether internal relocation would provide sufficient protection.",
//       "Gender-based violence intersects with trafficking claims, forced marriage, and honour-based violence in Nigeria. The updated FGM CPIN confirms inconsistent enforcement of the prohibition. Expert reports address intersectionality with other protection grounds and provide the granular, locality-specific analysis tribunals require under Immigration Tribunal Practice Direction paragraph 10.",
//     ],
//     faqs: [
//       {
//         question: "How prevalent is FGM in Nigeria and what is the state's response?",
//         answer:
//           "Nigeria has one of the highest absolute numbers of women and girls who have undergone FGM globally, with significant variation by state and ethnic group. While FGM is prohibited under the Violence Against Persons (Prohibition) Act 2015, enforcement is inconsistent and state protection is generally inadequate in areas where FGM is practised. Expert witnesses provide community-specific, state-specific analysis of risk and state protection availability.",
//       },
//       {
//         question: "What evidence does an expert provide in a daughter-at-risk FGM case?",
//         answer:
//           "In cases where a mother fears FGM for her daughter, the expert assesses prevalence of FGM in the specific ethnic group and state, whether the extended family has indicated intent, whether state protection is realistically available, and whether internal relocation would provide sufficient protection.",
//       },
//     ],
//     relatedCaseTypes: ["fgm-asylum", "asylum-appeal-ftt", "fresh-claims-nigeria"],
//   },
//   {
//     slug: "trafficking-juju",
//     title: "Trafficking & Juju Rituals",
//     metaTitle: "Trafficking & Juju Ritual Country Expert Reports | Nigeria",
//     metaDescription:
//       "Trafficking and juju ritual expert witness for UK asylum tribunals. Edo State routes, NRM, debt bondage, reintegration risk, and state protection for victims.",
//     h1: "Trafficking & Juju Ritual Country Expert Reports | Nigeria",
//     content: [
//       "Juju rituals are used by Nigerian trafficking networks, particularly those operating from Edo State and Benin City, to bind victims to their traffickers through fear of supernatural consequences for non-compliance or disclosure. Research confirms that juju rituals serve as a tool of enslavement but also provide a means of escape where the hold can be broken with appropriate cultural understanding.",
//       "Expert witnesses explain the role of juju in the specific trafficking context of the appellant's case, including debt bondage mechanisms, the relationship between traffickers and spiritual practitioners, and how juju control affects credibility assessments and reintegration planning. Reports address trafficking routes, the National Referral Mechanism (NRM) in the UK, and the parallel protection framework in Nigeria.",
//       "Returned trafficking victims face multiple risks in Nigeria: retaliation from trafficking networks, stigma and family rejection, and re-trafficking. State protection and reintegration support are often inadequate, particularly in high-trafficking areas such as Edo State. The updated Home Office CPIN on trafficking of women confirms inadequate state protection for victims.",
//     ],
//     faqs: [
//       {
//         question: "What is juju and how is it used in Nigerian trafficking?",
//         answer:
//           "Juju rituals are used by Nigerian trafficking networks, particularly those operating from Edo State, to bind victims to their traffickers through fear of supernatural consequences for non-compliance or disclosure. Research confirms that juju rituals serve as a tool of enslavement but also provide a means of escape where the hold can be broken. Expert witnesses explain the role of juju in the specific trafficking context of the appellant's case.",
//       },
//       {
//         question: "What is the risk for returned trafficking victims in Nigeria?",
//         answer:
//           "Returned trafficking victims face multiple risks in Nigeria: retaliation from trafficking networks, stigma and family rejection, and re-trafficking. State protection and reintegration support are often inadequate, particularly in high-trafficking areas. Expert witnesses assess the individual risk profile against current conditions and available support.",
//       },
//     ],
//     relatedCaseTypes: ["trafficking-nrm", "asylum-appeal-ftt", "deportation-removal-nigeria"],
//   },
//   {
//     slug: "actors-of-protection",
//     title: "Actors of Protection",
//     metaTitle: "Actors of Protection Nigeria Country Expert Reports | State Protection Analysis",
//     metaDescription:
//       "Actors of protection expert witness for Nigeria asylum cases. Nigerian Police Force, EFCC, August 2024 CPIN, geographic variation, and profile-specific analysis.",
//     h1: "Actors of Protection in Nigeria: Expert Witness Analysis UK",
//     content: [
//       "State protection in Nigeria varies significantly by location and appellant profile. The August 2024 updated Home Office CPIN on actors of protection confirms that protection is generally available in Lagos and Abuja for many profiles, but is limited or unavailable for LGBTQ+ individuals, IPOB members, Boko Haram targets in the North-East, and trafficking victims in high-risk areas.",
//       "The Nigerian Police Force has significant limitations, including corruption, resource constraints, and in some cases active complicity in harm against certain groups, particularly LGBTQ+ individuals. Expert witnesses assess both the formal existence of protection mechanisms and their practical effectiveness for the specific appellant profile, including the role of the EFCC, DSS, and state-level security agencies.",
//       "Geographic variation is critical. An expert report must distinguish between protection availability in Lagos, Abuja, Port Harcourt, and rural areas in the North-East or South-East. Reports address the HJ (Iran) internal protection test, the sufficiency of state protection under UNHCR guidelines, and whether non-state actors of protection (NGOs, family networks) can realistically substitute for ineffective state protection.",
//     ],
//     faqs: [
//       {
//         question: "Can the Nigerian state protect asylum seekers who return?",
//         answer:
//           "State protection in Nigeria varies significantly by location and profile. The August 2024 updated CPIN on actors of protection confirms that protection is generally available in Lagos and Abuja for many profiles, but is limited or unavailable for LGBTQ+ individuals, IPOB members, Boko Haram targets in the North-East, and trafficking victims. Expert witnesses provide profile-specific, state-specific analysis.",
//       },
//       {
//         question: "What role does the Nigerian Police Force play in protection assessments?",
//         answer:
//           "The Nigerian Police Force has significant limitations, including corruption, resource constraints, and in some cases active complicity in harm against certain groups (particularly LGBTQ+ individuals). Expert witnesses assess both the formal existence of protection mechanisms and their practical effectiveness for the specific appellant profile.",
//       },
//     ],
//     relatedCaseTypes: ["asylum-appeal-ftt", "upper-tribunal-nigeria", "deportation-removal-nigeria"],
//   },
//   {
//     slug: "internal-relocation-lagos",
//     title: "Internal Relocation Lagos & Abuja",
//     metaTitle: "Internal Relocation Nigeria Country Expert Reports | Lagos & Abuja Analysis",
//     metaDescription:
//       "Internal relocation expert witness for Nigeria asylum cases. Lagos and Abuja feasibility, profile-specific analysis, unduly harsh test, and EUAA 2026 guidance.",
//     h1: "Internal Relocation in Nigeria: Lagos & Abuja Expert Witness Analysis UK",
//     content: [
//       "Lagos and Abuja are frequently proposed as internal relocation alternatives in Nigerian asylum cases. Whether relocation is viable depends entirely on the appellant's profile. LGBTQ+ Nigerians generally cannot safely relocate because SSMPA enforcement applies nationwide and the EUAA 2026 country guidance confirms that where persecution is by the state, internal protection is not available.",
//       "For other profiles, including some Boko Haram targets and political dissidents, internal relocation to Lagos or Abuja may be feasible depending on the individual's circumstances, profile visibility, and the reach of persecutory actors. Expert witnesses provide profile-specific analysis addressing both safety and the unduly harsh test.",
//       "Beyond safety, the tribunal must assess whether it would be unduly harsh to expect the appellant to relocate, considering personal circumstances, support networks, language, employment prospects, and access to healthcare and accommodation. Expert witnesses provide analysis of practical conditions in Lagos and Abuja for the specific profile, including cost of living, housing availability, and employment markets.",
//     ],
//     faqs: [
//       {
//         question: "Can LGBTQ+ Nigerians internally relocate to Lagos or Abuja?",
//         answer:
//           "Internal relocation to Lagos or Abuja is not a viable option for LGBTQ+ Nigerians. The EUAA 2026 country guidance confirms that where persecution is by the state (which applies to LGBTQ+ individuals under SSMPA), internal protection is not available because state enforcement of SSMPA applies nationwide. Expert witnesses address this profile-specific analysis directly.",
//       },
//       {
//         question: 'How does the "unduly harsh" test apply to Nigerian internal relocation?',
//         answer:
//           "Beyond safety, the tribunal must assess whether it would be unduly harsh to expect the appellant to relocate, considering their personal circumstances, support networks, language, employment prospects, and access to healthcare and accommodation. Expert witnesses provide analysis of the practical conditions in Lagos and Abuja for the specific profile.",
//       },
//     ],
//     relatedCaseTypes: ["asylum-appeal-ftt", "upper-tribunal-nigeria", "deportation-removal-nigeria"],
//   },
//   {
//     slug: "political-persecution",
//     title: "Political Persecution",
//     metaTitle: "Political Persecution Nigeria Country Expert Reports | #EndSARS & Dissent",
//     metaDescription:
//       "Political persecution expert witness for Nigeria asylum cases. Journalists, human rights defenders, #EndSARS aftermath, regional tensions, and state protection.",
//     h1: "Political Persecution in Nigeria: Country Expert Reports",
//     content: [
//       "Political persecution in Nigeria affects journalists, human rights defenders, political opposition figures, and activists. State violence against protesters, exemplified by the #EndSARS movement and its aftermath, and ongoing suppression of dissent create real risks for those with a political profile. Federal authorities target high-profile opponents while state-level political violence affects those involved in local political tensions.",
//       "Expert witnesses assess the individual's specific political activities and profile against current country conditions, including any public statements, social media activity, membership of political organisations, and involvement in protests or human rights work. Reports address both national and regional dimensions of political persecution.",
//       "State protection for political dissidents is inconsistent. While high-profile cases may receive international attention, low-profile activists and journalists in states with acute political tensions face significant risk without effective protection. Expert reports cite current CPINs, EUAA guidance, and field research on enforcement patterns against political opponents.",
//     ],
//     faqs: [
//       {
//         question: "What political persecution risks exist in Nigeria?",
//         answer:
//           "Political persecution in Nigeria affects journalists, human rights defenders, political opposition figures, and activists. State violence against protesters, exemplified by the #EndSARS movement, and ongoing suppression of dissent create real risks for those with a political profile. Expert witnesses assess the individual's specific political activities and profile against current country conditions.",
//       },
//       {
//         question: "Is political persecution in Nigeria limited to specific regions?",
//         answer:
//           "Political persecution in Nigeria has both national and regional dimensions. At the national level, federal authorities target high-profile opponents. At the state level, local political violence and targeted persecution are significant, particularly in states with acute political tensions.",
//       },
//     ],
//     relatedCaseTypes: ["asylum-appeal-ftt", "fresh-claims-nigeria", "deportation-removal-nigeria"],
//   },
// ];
