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
  const jsonLd = buildInnerPageSchema({
    url: "https://www.sierrafishandpets.com/policies",
    name: "Store Policies, Returns & Taste Guarantee | Sierra Fish & Pets",
    description:
      "Review Sierra Fish & Pets store policies, 100% pet food taste guarantee, return policy, and livestock health guidelines in Renton, WA.",
    pageType: "WebPage",
    breadcrumbs: [
      { name: "Home", item: "https://www.sierrafishandpets.com" },
      { name: "Store Policies", item: "https://www.sierrafishandpets.com/policies" },
    ],
    abstract:
      "Official store policies for Sierra Fish & Pets in Renton, WA, including the 100% pet food taste guarantee, merchandise returns, aquarium livestock care policies, and customer support.",
    keywords: [
      "Sierra Fish & Pets policies",
      "100% taste guarantee pet food",
      "pet store return policy Renton",
      "aquarium livestock policy",
      "Sierra Fish & Pets refunds",
    ],
    about: [
      {
        "@type": "Thing",
        name: "Store Policies & Taste Guarantee",
        description:
          "Return, exchange, pet food taste guarantee, and live animal care policies at Sierra Fish & Pets.",
      },
    ],
    definedTerms: [
      "100% Taste Guarantee",
      "Return & Exchange Policy",
      "Livestock Care Policy",
      "Store Credit & Refunds",
      "Water Quality Verification",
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
