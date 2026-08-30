import type { Metadata } from "next";
import JsonLd from "../components/JsonLd";
import { absoluteUrl, pageMetadata, SITE_NAME, SITE_URL } from "../lib/seo";
import { JOBS } from "./jobs";

export const metadata: Metadata = pageMetadata({
  title: "Careers — Remote Developer Jobs in South Africa & Southern Africa",
  description:
    "Remote software engineering jobs at Zano Technologies for developers in South Africa, Zimbabwe and Southern Africa. Work with UK, Irish and Western European clients in your own time zone. Java, Golang, Python and frontend roles.",
  path: "/careers",
});

function jobPostingsJsonLd() {
  const datePosted = new Date().toISOString().slice(0, 10);
  return JOBS.map((job) => ({
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted,
    employmentType:
      job.type.toLowerCase().includes("contract") ? "CONTRACTOR" : "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: SITE_NAME,
      sameAs: SITE_URL,
      logo: absoluteUrl("/logo.png"),
    },
    applicantLocationRequirements: [
      { "@type": "Country", name: "South Africa" },
      { "@type": "Country", name: "Zimbabwe" },
    ],
    jobLocationType: "TELECOMMUTE",
    directApply: true,
    url: absoluteUrl("/careers"),
  }));
}

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {jobPostingsJsonLd().map((data, i) => (
        <JsonLd key={i} data={data} />
      ))}
      {children}
    </>
  );
}
