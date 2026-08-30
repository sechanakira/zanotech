import type { Metadata } from "next";

/**
 * Central SEO / site configuration.
 *
 * The canonical production domain is read from NEXT_PUBLIC_SITE_URL so it can be
 * changed per environment. It falls back to https://zanotech.io, which matches
 * the nginx server_name and the @zanotech.io contact addresses.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://zanotech.io"
).replace(/\/$/, "");

export const SITE_NAME = "Zano Technologies";

export const SITE_DESCRIPTION =
  "Zano Technologies is a UK-headquartered nearshoring partner that builds dedicated software teams in South Africa and English-speaking Southern Africa (including Zimbabwe) for businesses in the UK, Ireland and Western Europe. Same working day, GMT+2 time-zone overlap, senior Java, Golang, Python and full-stack engineers.";

/** Short description for social cards where space is tight. */
export const SITE_TAGLINE =
  "Nearshore software teams in South Africa & Southern Africa for UK, Irish and Western European businesses. Same time zone. Senior English-speaking engineers.";

/** Primary target markets — used for hreflang-style locale hints and copy. */
export const TARGET_LOCALES = [
  "en_GB",
  "en_IE",
  "en_US",
  "nl_NL",
  "de_DE",
  "fr_FR",
];

export const KEYWORDS = [
  "nearshore software development",
  "nearshoring to South Africa",
  "nearshore software development South Africa",
  "nearshore development company UK",
  "nearshore software teams Ireland",
  "nearshore developers Western Europe",
  "South African software developers",
  "Zimbabwe software developers",
  "English-speaking offshore developers Africa",
  "Southern Africa software outsourcing",
  "dedicated development teams South Africa",
  "staff augmentation South Africa",
  "same time zone software development UK",
  "GMT+2 nearshore development",
  "Java developers South Africa",
  "Golang developers South Africa",
  "Python developers South Africa",
  "offshore development GDPR compliant",
  "IT outsourcing Cape Town Johannesburg",
  "cost-effective software development Europe",
];

export const ORGANISATION_ADDRESS = {
  streetAddress: "Tiverton Work Hub, Market Centre, Off Newport Street",
  addressLocality: "Tiverton",
  postalCode: "EX16 6NH",
  addressCountry: "GB",
};

export const CONTACT_EMAIL = "info@zanotech.io";
export const CAREERS_EMAIL = "careers@zanotech.io";

/** Build an absolute URL for the site. */
export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

/** Helper to produce consistent per-page Metadata with canonical + OG + Twitter. */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    keywords: keywords ?? KEYWORDS,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_GB",
      alternateLocale: TARGET_LOCALES.filter((l) => l !== "en_GB"),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
