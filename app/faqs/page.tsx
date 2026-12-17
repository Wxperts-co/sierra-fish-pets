import React from "react";
import type { Metadata } from "next";
import FaqClient from "@/components/faqs/FaqClient";
import faqData from "@/data/faq.json";
import {
  CANONICAL_ORG_ID,
  CANONICAL_WEBSITE_ID,
  WXPERTS_CREATOR,
  WXPERTS_MAINTAINER,
} from "@/lib/organizationSchema";

export const metadata: Metadata = {
  title: "Pet Store & Aquarium FAQ | Sierra Fish & Pets Renton",
  description:
    "Get answers to FAQs on pet supplies, freshwater & saltwater fish, custom aquariums, water testing, and store hours at Sierra Fish & Pets in Renton, WA.",
  keywords: [
    "sierra fish and pets faq",
    "frequently asked questions pet store renton",
    "pet store faq renton wa",
    "free aquarium water testing renton",
    "custom aquarium installation seattle",
    "freshwater and saltwater fish renton",
    "pet nail trimming renton wa",
    "dog adoption events renton wa",
    "fish of the month club sierra pets",
    "sierra fish and pets store hours",
    "pet supplies renton wa",
  ],
  alternates: {
    canonical: "https://www.sierrafishandpets.com/faqs",
  },
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
  },
  openGraph: {
    title: "Pet Store & Aquarium FAQ | Sierra Fish & Pets Renton",
    description:
      "Get answers to FAQs on pet supplies, freshwater & saltwater fish, custom aquariums, water testing, and store hours at Sierra Fish & Pets in Renton, WA.",
    url: "https://www.sierrafishandpets.com/faqs",
    siteName: "Sierra Fish & Pets",
    images: [
      {
        url: "https://www.sierrafishandpets.com/images/banner/shophero3.png",
        width: 1200,
        height: 630,
        alt: "Frequently Asked Questions - Sierra Fish & Pets Renton, WA",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pet Store & Aquarium FAQ | Sierra Fish & Pets Renton",
    description:
      "Get answers to FAQs on pet supplies, freshwater & saltwater fish, custom aquariums, water testing, and store hours at Sierra Fish & Pets in Renton, WA.",
    images: ["https://www.sierrafishandpets.com/images/banner/shophero3.png"],
  },
};

export default function FaqPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["FAQPage", "WebPage"],
        "@id": "https://www.sierrafishandpets.com/faqs#webpage",
        url: "https://www.sierrafishandpets.com/faqs",
        name: "Pet Store & Aquarium FAQ | Sierra Fish & Pets Renton",
        description:
          "Get answers to FAQs on pet supplies, freshwater & saltwater fish, custom aquariums, water testing, and store hours at Sierra Fish & Pets in Renton, WA.",
        abstract:
          "Frequently asked questions covering Sierra Fish & Pets store hours, aquarium water testing, custom aquarium installations, live fish guarantees, and pet nail/wing trimming services in Renton, WA.",
        keywords: [
          "Sierra Fish & Pets FAQ",
          "Pet Store Renton WA",
          "Aquarium Water Testing",
          "Custom Aquarium Installation",
          "Store Hours Renton",
        ],
        about: [
          {
            "@type": "Service",
            name: "Aquarium & Pet Care Support",
            description:
              "Answers to common questions about water testing, custom tank builds, livestock guarantees, and store policies.",
          },
        ],
        mentions: [
          { "@type": "Organization", name: "Sierra Fish & Pets" },
          { "@type": "DefinedTerm", name: "Aquarium Water Testing" },
          { "@type": "DefinedTerm", name: "Custom Aquarium Installation" },
          { "@type": "DefinedTerm", name: "7-Day Freshwater Guarantee" },
          { "@type": "DefinedTerm", name: "Fish of the Month Club" },
          { "@type": "DefinedTerm", name: "Pet Nail & Wing Trims" },
          { "@type": "City", name: "Renton" },
          { "@type": "AdministrativeArea", name: "Washington" },
        ],
        isPartOf: { "@id": CANONICAL_WEBSITE_ID },
        publisher: { "@id": CANONICAL_ORG_ID },
        creator: WXPERTS_CREATOR,
        maintainer: WXPERTS_MAINTAINER,
        breadcrumb: { "@id": "https://www.sierrafishandpets.com/faqs#breadcrumb" },
        mainEntity: faqData.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.sierrafishandpets.com/faqs#breadcrumb",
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
            name: "FAQs",
            item: "https://www.sierrafishandpets.com/faqs",
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <FaqClient />
    </>
  );
}

