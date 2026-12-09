import React from "react";
import type { Metadata } from "next";
import { CANONICAL_ORG_ID, CANONICAL_ORGANIZATION_ENTITY, REGIONAL_AREA_SERVED } from "@/lib/organizationSchema";

export const metadata: Metadata = {
  title: "Special Order Pets & Rare Fish | Sierra Fish & Pets",
  description:
    "Special order rare freshwater & saltwater fish, exotic reptiles, and birds in Renton, WA with custom sourcing and healthy arrivals at Sierra Fish & Pets.",
  keywords: [
    "special order pets renton wa",
    "rare fish special order",
    "exotic reptiles renton",
    "custom pet sourcing",
    "sierra fish and pets special orders",
    "special order tropical fish",
  ],
  alternates: {
    canonical: "https://www.sierrafishandpets.com/special-order-animals",
  },
  openGraph: {
    title: "Special Order Pets & Rare Fish | Sierra Fish & Pets",
    description:
      "Special order rare freshwater & saltwater fish, exotic reptiles, and birds in Renton, WA with custom sourcing and healthy arrivals at Sierra Fish & Pets.",
    url: "https://www.sierrafishandpets.com/special-order-animals",
    siteName: "Sierra Fish & Pets",
    images: [
      {
        url: "https://www.sierrafishandpets.com/images/services/s1.png",
        width: 1200,
        height: 630,
        alt: "Special Order Pets & Rare Fish - Sierra Fish & Pets",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Special Order Pets & Rare Fish | Sierra Fish & Pets",
    description:
      "Special order rare freshwater & saltwater fish, exotic reptiles, and birds in Renton, WA with custom sourcing and healthy arrivals at Sierra Fish & Pets.",
    images: ["https://www.sierrafishandpets.com/images/services/s1.png"],
  },
};

export default function SpecialOrderAnimalsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.sierrafishandpets.com"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Services",
            "item": "https://www.sierrafishandpets.com/services"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Special Order Pets",
            "item": "https://www.sierrafishandpets.com/special-order-animals"
          }
        ]
      },
      {
        ...CANONICAL_ORGANIZATION_ENTITY
      },
      {
        "@type": "Service",
        "serviceType": "Special Order Pets & Rare Fish Sourcing",
        "provider": {
          "@id": CANONICAL_ORG_ID
        },
        "areaServed": REGIONAL_AREA_SERVED,
        "description": "Custom sourcing service for rare freshwater and saltwater fish, exotic reptiles, and specialty birds from certified ethical breeders and importers."
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {children}
    </>
  );
}
