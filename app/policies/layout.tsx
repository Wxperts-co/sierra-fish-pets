import React from "react";
import type { Metadata } from "next";
import { buildInnerPageSchema } from "@/lib/pageSchema";

export const metadata: Metadata = {
  title: "Store Policies, Returns & Taste Guarantee | Sierra Fish & Pets",
  description:
    "Review Sierra Fish & Pets store policies, 100% pet food taste guarantee, return policy, and livestock health guidelines in Renton, WA.",
  alternates: {
    canonical: "https://www.sierrafishandpets.com/policies",
  },
};

export default function PoliciesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.sierrafishandpets.com/policies#webpage",
        url: "https://www.sierrafishandpets.com/policies",
        name: "Store Policies, Returns & Taste Guarantee | Sierra Fish & Pets",
        description:
          "Review Sierra Fish & Pets store policies, 100% pet food taste guarantee, return policy, and livestock health guidelines in Renton, WA.",
        about: [
          {
            "@type": "DefinedTerm",
            name: "Pet Food Return Guarantee",
            description:
              "100% taste and palatability guarantee allowing exchange or refund if pets do not love their food purchased from Sierra Fish & Pets.",
          },
          {
            "@type": "DefinedTerm",
            name: "Freshwater Fish Guarantee",
            description:
              "7-day live health guarantee on freshwater fish exclusively, requiring store water sample verification and receipt lookup.",
          },
          {
            "@type": "DefinedTerm",
            name: "Return Shipping & Freight",
            description:
              "Policies governing return freight, carrier shipping costs, promotional free shipping deductions, and trackable shipping recommendations.",
          },
          {
            "@type": "Service",
            name: "Customer Service & Returns Assistance",
            description:
              "Assistance provided by the Sierra Fish & Pets team for managing in-store or online return instructions and product exchanges.",
          },
        ],
        abstract:
          "The Sierra Fish & Pets store policies page outlines comprehensive consumer guarantees, including a 100% pet food taste and palatability guarantee and a 7-day live health guarantee for freshwater fish backed by aquarium water testing. It details return freight responsibilities, original packaging requirements, store receipt or rewards account verification rules, and customer service contact channels.",
        keywords: [
          "Store Policies",
          "Pet Food Return Guarantee",
          "Freshwater Fish Guarantee",
          "Return Shipping & Freight",
          "Palatability Guarantee",
          "Renton",
          "Sierra Fish & Pets",
        ],
        mentions: [
          { "@type": "Organization", name: "Sierra Fish & Pets" },
          { "@type": "City", name: "Renton" },
          { "@type": "State", name: "WA" },
          { "@type": "DefinedTerm", name: "98057" },
          { "@type": "Place", name: "601 S Grady Way" },
          { "@type": "Organization", name: "Instagram" },
          { "@type": "Organization", name: "Facebook" },
          { "@type": "Organization", name: "YouTube" },
          { "@type": "Organization", name: "Yelp" },
          { "@type": "Service", name: "Pet Food Return Guarantee" },
          { "@type": "Service", name: "Freshwater Fish Guarantee" },
          { "@type": "Service", name: "Return Shipping & Freight" },
          { "@type": "Service", name: "Customer Service" },
          { "@type": "Service", name: "Aquarium Water Testing" },
          { "@type": "DefinedTerm", name: "100% Taste & Palatability Guarantee" },
          { "@type": "DefinedTerm", name: "7-Day Live Health Guarantee" },
          { "@type": "DefinedTerm", name: "Water Quality Parameter Verification" },
          { "@type": "DefinedTerm", name: "Rewards Account Lookup" },
          { "@type": "DefinedTerm", name: "Trackable Shipping Service" },
          { "@type": "DefinedTerm", name: "Shipping Insurance" },
        ],
        isPartOf: { "@id": "https://www.sierrafishandpets.com/#website" },
        publisher: { "@id": "https://www.sierrafishandpets.com/#localbusiness" },
        creator: {
          "@type": "Organization",
          "@id": "https://wxperts.co",
          name: "Wxperts Inc.",
          url: "https://wxperts.co",
        },
        maintainer: {
          "@type": "Organization",
          "@id": "https://wxperts.co",
        },
        breadcrumb: { "@id": "https://www.sierrafishandpets.com/policies#breadcrumb" },
        mainEntity: { "@id": "https://www.sierrafishandpets.com/#localbusiness" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.sierrafishandpets.com/policies#breadcrumb",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.sierrafishandpets.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Policies & Returns",
            item: "https://www.sierrafishandpets.com/policies",
          },
        ],
      },
    ],
  };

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
