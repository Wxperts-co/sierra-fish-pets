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
  const jsonLd = buildInnerPageSchema({
    url: "https://www.sierrafishandpets.com/return-policy",
    name: "Return Policy & 100% Taste Guarantee | Sierra Fish & Pets",
    description:
      "Read Sierra Fish & Pets return policy, exchange terms, and 100% pet food taste guarantee for Renton, WA shoppers.",
    pageType: "WebPage",
    breadcrumbs: [
      { name: "Home", item: "https://www.sierrafishandpets.com" },
      { name: "Return Policy", item: "https://www.sierrafishandpets.com/return-policy" },
    ],
    abstract:
      "Return, refund, and exchange policy for Sierra Fish & Pets in Renton, WA, including the 100% taste guarantee on dog and cat food and livestock care guidelines.",
    keywords: [
      "Sierra Fish & Pets return policy",
      "pet food taste guarantee",
      "aquarium return policy Renton",
      "pet supply exchanges",
    ],
    about: [
      {
        "@type": "Thing",
        name: "Return Policy & Taste Guarantee",
        description:
          "Customer return, exchange, and pet food satisfaction guarantee policies at Sierra Fish & Pets.",
      },
    ],
    definedTerms: [
      "Return Policy",
      "100% Taste Guarantee",
      "Merchandise Exchange",
      "Livestock Policy",
      "Receipt Verification",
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
