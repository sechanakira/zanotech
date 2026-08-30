import {
  absoluteUrl,
  CONTACT_EMAIL,
  ORGANISATION_ADDRESS,
  SITE_NAME,
  SITE_URL,
  SITE_DESCRIPTION,
} from "./seo";

/**
 * JSON-LD graph describing the organisation and website. Rendered once in the
 * root layout so it applies site-wide. Search engines use this to understand
 * that Zano Technologies is a UK-based professional services company that
 * serves the UK, Ireland and Western Europe from Southern Africa.
 */
export function organizationJsonLd() {
  const orgId = `${SITE_URL}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": orgId,
        name: SITE_NAME,
        legalName: "Zano Technologies Ltd",
        url: SITE_URL,
        logo: absoluteUrl("/logo.png"),
        image: absoluteUrl("/opengraph-image"),
        description: SITE_DESCRIPTION,
        email: CONTACT_EMAIL,
        slogan:
          "Nearshore software development in South Africa and Southern Africa for the UK, Ireland and Western Europe.",
        knowsLanguage: ["en-GB", "en"],
        address: {
          "@type": "PostalAddress",
          streetAddress: ORGANISATION_ADDRESS.streetAddress,
          addressLocality: ORGANISATION_ADDRESS.addressLocality,
          postalCode: ORGANISATION_ADDRESS.postalCode,
          addressCountry: ORGANISATION_ADDRESS.addressCountry,
        },
        areaServed: [
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "Country", name: "Ireland" },
          { "@type": "Country", name: "Netherlands" },
          { "@type": "Country", name: "Germany" },
          { "@type": "Country", name: "France" },
          { "@type": "Country", name: "Belgium" },
          { "@type": "Place", name: "Western Europe" },
        ],
        makesOffer: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Nearshore software development teams",
              serviceType: "Nearshore software development",
              areaServed: "Western Europe",
              provider: { "@id": orgId },
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Staff augmentation and dedicated engineers",
              serviceType: "IT staff augmentation",
              provider: { "@id": orgId },
            },
          },
        ],
        // Where the delivery talent is based.
        location: [
          { "@type": "Place", name: "South Africa" },
          { "@type": "Place", name: "Zimbabwe" },
          { "@type": "Place", name: "Namibia" },
          { "@type": "Place", name: "Botswana" },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        publisher: { "@id": orgId },
        inLanguage: "en-GB",
      },
    ],
  };
}

interface FaqEntry {
  question: string;
  answer: string;
}

export function faqJsonLd(entries: FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map((e) => ({
      "@type": "Question",
      name: e.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: e.answer,
      },
    })),
  };
}

export function serviceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Nearshore Software Development in Southern Africa",
    serviceType: "Nearshore software development and staff augmentation",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: [
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Ireland" },
      { "@type": "Country", name: "Germany" },
      { "@type": "Country", name: "Netherlands" },
      { "@type": "Country", name: "France" },
      { "@type": "Country", name: "Belgium" },
    ],
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: SITE_URL,
      serviceLocation: [
        { "@type": "Place", name: "South Africa" },
        { "@type": "Place", name: "Zimbabwe" },
      ],
    },
    description:
      "Dedicated, English-speaking nearshore engineering teams based in South Africa and Southern Africa, working the same business hours as clients in the UK, Ireland and Western Europe (GMT+2).",
  };
}
