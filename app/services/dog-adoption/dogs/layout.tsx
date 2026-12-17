import React from "react";
import type { Metadata } from "next";
import { buildInnerPageSchema } from "@/lib/pageSchema";

export const metadata: Metadata = {
  title: "Available Dogs for Adoption | Sierra Fish & Pets Renton",
  description:
    "Browse adoptable dogs featured with our partner rescues and monthly dog adoption events at Sierra Fish & Pets in Renton, WA.",
  alternates: {
    canonical: "https://www.sierrafishandpets.com/services/dog-adoption/dogs",
  },
};

export default function AvailableDogsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = buildInnerPageSchema({
    url: "https://www.sierrafishandpets.com/services/dog-adoption/dogs",
    name: "Available Dogs for Adoption | Sierra Fish & Pets Renton",
    description:
      "Browse adoptable dogs featured with our partner rescues and monthly dog adoption events at Sierra Fish & Pets in Renton, WA.",
    pageType: ["WebPage", "CollectionPage"],
    breadcrumbs: [
      { name: "Home", item: "https://www.sierrafishandpets.com" },
      { name: "Services", item: "https://www.sierrafishandpets.com/services" },
      { name: "Dog Adoption", item: "https://www.sierrafishandpets.com/services/dog-adoption" },
      {
        name: "Available Dogs",
        item: "https://www.sierrafishandpets.com/services/dog-adoption/dogs",
      },
    ],
    abstract:
      "Directory of dogs currently available for adoption through Sierra Fish & Pets partner rescue events in Renton, Washington, with breed, gender, and adoption inquiry options.",
    keywords: [
      "adoptable dogs Renton WA",
      "Sierra Fish & Pets dog adoption",
      "rescue dogs King County",
      "monthly dog adoption Renton",
    ],
    about: [
      {
        "@type": "Service",
        name: "Available Rescue Dogs Directory",
        description:
          "Live listing of adoptable rescue dogs featured at Sierra Fish & Pets monthly community adoption events.",
      },
    ],
    definedTerms: [
      "Adoptable Rescue Dogs",
      "Rescue Partner Program",
      "Adoption Inquiry",
      "Astro Share the Love Program",
      "Renton Dog Adoption",
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
