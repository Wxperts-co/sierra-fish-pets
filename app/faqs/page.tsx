import React from "react";
import type { Metadata } from "next";
import FaqClient from "@/components/faqs/FaqClient";
import faqData from "@/data/faq.json";
import { CANONICAL_ORGANIZATION_ENTITY } from "@/lib/organizationSchema";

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
        isPartOf: {
          "@type": "WebSite",
          "@id": "https://www.sierrafishandpets.com/#website",
          url: "https://www.sierrafishandpets.com",
          name: "Sierra Fish & Pets",
        },
        breadcrumb: {
          "@type": "BreadcrumbList",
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
        ...CANONICAL_ORGANIZATION_ENTITY,
        image: [
          "https://www.sierrafishandpets.com/images/banner/shophero3.png",
          "https://www.sierrafishandpets.com/images/banner/shophero5.png",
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

