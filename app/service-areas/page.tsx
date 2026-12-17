import React from "react";
import type { Metadata } from "next";
import ServiceAreasHubClient from "@/components/service-areas/ServiceAreasHubClient";
import { buildInnerPageSchema } from "@/lib/pageSchema";

export const metadata: Metadata = {
  title: "Service Areas & Pet Supply Locations | Sierra Fish & Pets",
  description:
    "Explore communities served by Sierra Fish & Pets across King County, WA including Kent, Tukwila, SeaTac, Covington, Newcastle, Bellevue, Seattle, Des Moines, and Maple Valley.",
  keywords:
    "service areas Sierra Fish and Pets, King County pet shop, Kent WA pet supplies, Bellevue WA aquarium accessories, Seattle WA fish store, Tukwila WA pet food, SeaTac WA puppy supplies, Covington WA pet store, Newcastle WA dog supplies, Des Moines WA aquariums, Maple Valley WA pet food",
  alternates: {
    canonical: "https://www.sierrafishandpets.com/service-areas",
  },
  openGraph: {
    title: "Service Areas & Pet Supply Locations | Sierra Fish & Pets",
    description:
      "Explore communities served by Sierra Fish & Pets across King County, WA including Kent, Tukwila, SeaTac, Covington, Newcastle, Bellevue, Seattle, Des Moines, and Maple Valley.",
    url: "https://www.sierrafishandpets.com/service-areas",
    siteName: "Sierra Fish & Pets",
    locale: "en_US",
    type: "website",
  },
};

export default function ServiceAreasPage() {
  const jsonLd = buildInnerPageSchema({
    url: "https://www.sierrafishandpets.com/service-areas",
    name: "Service Areas & Pet Supply Locations | Sierra Fish & Pets",
    description:
      "Explore communities served by Sierra Fish & Pets across King County, WA including Kent, Tukwila, SeaTac, Covington, Newcastle, Bellevue, Seattle, Des Moines, and Maple Valley.",
    pageType: ["WebPage", "CollectionPage"],
    breadcrumbs: [
      { name: "Home", item: "https://www.sierrafishandpets.com" },
      { name: "Service Areas", item: "https://www.sierrafishandpets.com/service-areas" },
    ],
    abstract:
      "Regional service footprint for Sierra Fish & Pets in Renton, WA, serving pet owners and custom aquarium clients across Bellevue, Seattle, Kent, Tukwila, SeaTac, Newcastle, Mercer Island, Covington, Des Moines, and Maple Valley.",
    keywords: [
      "service areas Sierra Fish and Pets",
      "King County pet shop",
      "Bellevue WA aquarium installation",
      "Seattle WA fish store",
      "Kent WA pet supplies",
      "Renton WA pet store",
    ],
    about: [
      {
        "@type": "Service",
        name: "King County & Eastside Aquarium & Pet Supply Coverage",
        description:
          "Custom aquarium design, maintenance, and specialty pet supply access serving Greater Seattle, Eastside, and South King County communities.",
      },
    ],
    definedTerms: [
      "King County Service Footprint",
      "Eastside Custom Aquarium Service",
      "Greater Seattle Aquatics",
      "South King County Pet Supplies",
      "Puget Sound Aquarium Maintenance",
    ],
    extraMentions: [
      { "@type": "City", name: "Renton" },
      { "@type": "City", name: "Bellevue" },
      { "@type": "City", name: "Seattle" },
      { "@type": "City", name: "Kent" },
      { "@type": "City", name: "Tukwila" },
      { "@type": "City", name: "SeaTac" },
      { "@type": "City", name: "Newcastle" },
      { "@type": "City", name: "Covington" },
      { "@type": "City", name: "Des Moines" },
      { "@type": "City", name: "Maple Valley" },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceAreasHubClient />
    </>
  );
}
