/** Apex is the live canonical host — www redirects at the edge (see netlify.toml). */
export const SITE_URL = "https://nigeriaexpert.com";
export const SITE_NAME = "NigeriaExpert";
export const SITE_EMAIL = "cases@nigeriaexpert.com";
/** Practitioner-facing scope without repeating jurisdiction in every sentence. */
export const SITE_SCOPE =
  "NigeriaExpert provides Nigeria country expert reports for immigration solicitors and Legal Aid practitioners instructing on asylum and human rights appeals.";
export const LINKEDIN_URL = "https://www.linkedin.com/company/NigeriaExpertWitness";

/** Brand palette from NigeriaExpert guidelines. */
export const COLORS = {
  primary: "#1A1210",
  accent: "#B91B43",
  hibiscus: "#B91B43",
  clay: "#B16E56",
  background: "#FFF7EF",
  sectionAlt: "#EAE0D4",
  border: "#C9BBAE",
  heading: "#1A1210",
  body: "#5C534C",
  inkMuted: "#414141",
} as const;
