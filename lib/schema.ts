import { SITE_EMAIL, SITE_URL, LINKEDIN_URL } from "./constants";

export type FAQ = { question: string; answer: string };
export type BreadcrumbItem = { name: string; href?: string };

export function faqSchema(faqs: FAQ[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumbSchema(
  items: ({ name?: string; label?: string; href?: string })[],
  currentPath?: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => {
      const isLast = i === items.length - 1;
      const href = item.href ?? (isLast && currentPath ? currentPath : undefined);
      const name = item.name ?? item.label ?? "";
      return {
        "@type": "ListItem",
        position: i + 1,
        name,
        ...(href ? { item: `${SITE_URL}${href}` } : {}),
      };
    }),
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "NigeriaExpert",
    legalName: "NigeriaExpert",
    url: SITE_URL,
    email: SITE_EMAIL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/icon-512.png`,
      width: 512,
      height: 512,
    },
    image: `${SITE_URL}/brand/logo.png`,
    address: { "@type": "PostalAddress", addressCountry: "GB" },
    sameAs: [LINKEDIN_URL],
  };
}

export function professionalServiceSchema() {
  const services = [
    "Country Condition Reports",
    "LGBTQ+ Asylum Reports",
    "IPOB/Biafra Risk Assessment",
    "FGM Expert Reports",
    "Trafficking & Juju Reports",
    "CPIN Challenge Reports",
    "Internal Relocation Analysis",
    "Expert Witness Oral Evidence",
  ];
  return {
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#professional-service`,
    name: "NigeriaExpert country evidence",
    url: SITE_URL,
    serviceType: "Country expert witness reports",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Immigration and asylum tribunals",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "NigeriaExpert services",
      itemListElement: services.map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
    },
  };
}

export function homepageGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationSchema(), professionalServiceSchema()],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "NigeriaExpert",
    url: SITE_URL,
    inLanguage: "en-GB",
    publisher: { "@id": `${SITE_URL}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/glossary?q={search_term_string}`,
      },
      "query-input": {
        "@type": "PropertyValueSpecification",
        valueRequired: true,
        valueName: "search_term_string",
      },
    },
  };
}

export function serviceNode(id: string, name: string, description: string, href = `/services/${id}`) {
  return {
    "@type": "Service",
    "@id": `${SITE_URL}/services#${id}`,
    url: `${SITE_URL}${href}`,
    name,
    description,
    provider: { "@id": `${SITE_URL}/#organization` },
  };
}

export function servicesPageGraph(
  services: { id: string; name: string; description: string; href?: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema(),
      ...services.map((s) => serviceNode(s.id, s.name, s.description, s.href)),
    ],
  };
}

export function articleSchema(opts: {
  headline: string;
  description: string;
  path: string;
  aboutServiceId?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.headline,
    description: opts.description,
    url: `${SITE_URL}${opts.path}`,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
      "@type": "Organization",
      name: "NigeriaExpert",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon-512.png`,
      },
    },
    ...(opts.aboutServiceId
      ? { about: { "@id": `${SITE_URL}/services#${opts.aboutServiceId}` } }
      : {}),
  };
}

export function personSchema(expert: {
  name: string;
  jobTitle: string;
  description: string;
  expertise: string[];
}) {
  return {
    "@type": "Person",
    name: expert.name,
    jobTitle: expert.jobTitle,
    description: expert.description,
    knowsAbout: expert.expertise,
    worksFor: { "@id": `${SITE_URL}/#organization` },
  };
}
