import React from "react";
import type { Metadata } from "next";
import { buildInnerPageSchema } from "@/lib/pageSchema";

export const metadata: Metadata = {
  title: "Weekly Pet Store Flyers & Deals | Sierra Fish & Pets",
  description:
    "View weekly flyers, discounts, and sales on pet supplies, fish food, aquariums, and accessories at Sierra Fish & Pets in Renton, WA.",
  keywords: [
    "weekly pet store flyers renton",
    "pet supplies weekly sales",
    "aquarium discounts renton wa",
    "fish store flyer specials",
    "sierra fish and pets flyer",
    "pet deals renton",
  ],
  alternates: {
    canonical: "https://www.sierrafishandpets.com/flyers",
  },
  openGraph: {
    title: "Weekly Pet Store Flyers & Deals | Sierra Fish & Pets",
    description:
      "View weekly flyers, discounts, and sales on pet supplies, fish food, aquariums, and accessories at Sierra Fish & Pets in Renton, WA.",
    url: "https://www.sierrafishandpets.com/flyers",
    siteName: "Sierra Fish & Pets",
    images: [
      {
        url: "https://www.sierrafishandpets.com/images/banner/shophero3.png",
        width: 1200,
        height: 630,
        alt: "Weekly Flyers & Specials - Sierra Fish & Pets",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Weekly Pet Store Flyers & Deals | Sierra Fish & Pets",
    description:
      "View weekly flyers, discounts, and sales on pet supplies, fish food, aquariums, and accessories at Sierra Fish & Pets in Renton, WA.",
    images: ["https://www.sierrafishandpets.com/images/banner/shophero3.png"],
  },
};

export default function FlyersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = buildInnerPageSchema({
    url: "https://www.sierrafishandpets.com/flyers",
    name: "Weekly Pet Store Flyers & Deals | Sierra Fish & Pets",
    description:
      "View weekly flyers, discounts, and sales on pet supplies, fish food, aquariums, and accessories at Sierra Fish & Pets in Renton, WA.",
    pageType: ["WebPage", "CollectionPage"],
    breadcrumbs: [
      { name: "Home", item: "https://www.sierrafishandpets.com" },
      { name: "Weekly Flyers", item: "https://www.sierrafishandpets.com/flyers" },
    ],
    abstract:
      "Current weekly flyers, multi-flyer store promotions, and seasonal deals on aquarium supplies, dog and cat nutrition, reptile habitats, and bird essentials at Sierra Fish & Pets in Renton, Washington.",
    keywords: [
      "weekly pet store flyers Renton",
      "pet supplies weekly sales",
      "aquarium discounts Renton WA",
      "fish store flyer specials",
      "Sierra Fish & Pets flyer",
    ],
    about: [
      {
        "@type": "Thing",
        name: "Weekly Store Flyers & Promotions",
        description:
          "Downloadable and viewable in-store promotional flyers covering aquatic livestock, pet food, and habitat supplies.",
      },
    ],
    definedTerms: [
      "Weekly Store Flyers",
      "Seasonal Pet Promotions",
      "Aquarium Supply Discounts",
      "In-Store Pet Deals",
      "Astro Loyalty Specials",
      "Frequent Buyer Savings",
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
