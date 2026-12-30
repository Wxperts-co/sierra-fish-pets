import React from "react";
import type { Metadata } from "next";
import { buildInnerPageSchema } from "@/lib/pageSchema";

export const metadata: Metadata = {
  title: "Return Policy & 100% Taste Guarantee | Sierra Fish & Pets",
  description:
    "Read Sierra Fish & Pets return policy, exchange terms, and 100% pet food taste guarantee for Renton, WA shoppers.",
  alternates: {
    canonical: "https://www.sierrafishandpets.com/return-policy",
  },
};

export default function ReturnPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.sierrafishandpets.com/return-policy#webpage",
        url: "https://www.sierrafishandpets.com/return-policy",
        name: "Return Policy & 100% Taste Guarantee | Sierra Fish & Pets",
        description:
          "Read Sierra Fish & Pets return policy, exchange terms, and 100% pet food taste guarantee for Renton, WA shoppers.",
        about: [
          {
            "@type": "Service",
            name: "Pet Food Return Guarantee",
            description:
              "100% taste and palatability guarantee allowing exchange or refund if pets refuse food.",
          },
          {
            "@type": "Service",
            name: "Freshwater Fish Guarantee",
            description:
              "7-day live health guarantee on freshwater fish with water sample verification.",
          },
          {
            "@type": "Service",
            name: "Return Shipping and Freight",
            description:
              "Return freight and carrier shipping guidelines and customer responsibility policies.",
          },
          {
            "@type": "DefinedTerm",
            name: "Store Policies and Guarantees",
            description:
              "Comprehensive customer service policies, return windows, and verification requirements.",
          },
        ],
        abstract:
          "The Sierra Fish & Pets return policy outlines customer guidelines for product returns, mail-in freight responsibilities, the 100% pet food taste and palatability guarantee, and the 7-day live health guarantee for freshwater fish backed by aquarium water testing.",
        keywords: [
          "Return Policy",
          "100% Taste Guarantee",
          "Pet Food Return Guarantee",
          "Freshwater Fish Guarantee",
          "Return Shipping and Freight",
          "Sierra Fish & Pets",
          "Renton",
          "WA",
        ],
        mentions: [
          { "@type": "Organization", name: "Sierra Fish & Pets" },
          { "@type": "Organization", name: "Sierra Rewards" },
          { "@type": "Service", name: "Pet Food Return Guarantee" },
          { "@type": "Service", name: "Freshwater Fish Guarantee" },
          { "@type": "Service", name: "Return Shipping & Freight" },
          { "@type": "Service", name: "Customer Service" },
          { "@type": "Service", name: "Aquarium Water Testing" },
          { "@type": "DefinedTerm", name: "100% Taste & Palatability Guarantee" },
          { "@type": "DefinedTerm", name: "7-Day Live Health Guarantee" },
          { "@type": "DefinedTerm", name: "Free Shipping" },
          { "@type": "DefinedTerm", name: "Store Receipt" },
          { "@type": "City", name: "Renton" },
          { "@type": "City", name: "Kent" },
          { "@type": "City", name: "Tukwila" },
          { "@type": "City", name: "SeaTac" },
          { "@type": "City", name: "Covington" },
          { "@type": "City", name: "Newcastle" },
          { "@type": "City", name: "Bellevue" },
          { "@type": "City", name: "Seattle" },
          { "@type": "City", name: "Des Moines" },
          { "@type": "City", name: "Maple Valley" },
          { "@type": "State", name: "WA" },
          { "@type": "Organization", name: "Instagram" },
          { "@type": "Organization", name: "Facebook" },
          { "@type": "Organization", name: "YouTube" },
          { "@type": "Organization", name: "Yelp" },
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
        breadcrumb: { "@id": "https://www.sierrafishandpets.com/return-policy#breadcrumb" },
        mainEntity: { "@id": "https://www.sierrafishandpets.com/#localbusiness" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.sierrafishandpets.com/return-policy#breadcrumb",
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
            name: "Store Policies & Guarantees",
            item: "https://www.sierrafishandpets.com/return-policy",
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
