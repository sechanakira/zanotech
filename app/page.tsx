import type { Metadata } from "next";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Locations from "./components/Locations";
import Faq, { FAQ_ITEMS } from "./components/Faq";
import JsonLd from "./components/JsonLd";
import { pageMetadata, SITE_DESCRIPTION } from "./lib/seo";
import { faqJsonLd, serviceJsonLd } from "./lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title:
    "Nearshore Software Development in South Africa for UK, Irish & European Businesses",
  description: SITE_DESCRIPTION,
  path: "/",
});

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <JsonLd data={serviceJsonLd()} />
      <JsonLd data={faqJsonLd(FAQ_ITEMS)} />
      <Hero />
      <Services />
      <About />
      <Locations />
      <Faq />
    </div>
  );
}
