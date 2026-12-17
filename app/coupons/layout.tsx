import React from "react";
import type { Metadata } from "next";
import { buildInnerPageSchema } from "@/lib/pageSchema";

export const metadata: Metadata = {
  title: "Pet Coupons & Special Deals | Sierra Fish & Pets Renton",
  description:
    "Save on pet supplies, dog & cat food, aquarium tanks, and reptile care with exclusive online and in-store coupons from Sierra Fish & Pets in Renton, WA.",
  keywords: [
    "pet coupons renton wa",
    "aquarium discount codes",
    "dog food coupons",
    "pet supply promo codes",
    "sierra fish and pets deals",
    "pet store discounts renton",
  ],
  alternates: {
    canonical: "https://www.sierrafishandpets.com/coupons",
  },
  openGraph: {
    title: "Pet Coupons & Special Deals | Sierra Fish & Pets Renton",
    description:
      "Save on pet supplies, dog & cat food, aquarium tanks, and reptile care with exclusive online and in-store coupons from Sierra Fish & Pets in Renton, WA.",
    url: "https://www.sierrafishandpets.com/coupons",
    siteName: "Sierra Fish & Pets",
    images: [
      {
        url: "https://www.sierrafishandpets.com/images/banner/shophero3.png",
        width: 1200,
        height: 630,
        alt: "Coupons & Deals - Sierra Fish & Pets",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pet Coupons & Special Deals | Sierra Fish & Pets Renton",
    description:
      "Save on pet supplies, dog & cat food, aquarium tanks, and reptile care with exclusive online and in-store coupons from Sierra Fish & Pets in Renton, WA.",
    images: ["https://www.sierrafishandpets.com/images/banner/shophero3.png"],
  },
};

export default function CouponsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = buildInnerPageSchema({
    url: "https://www.sierrafishandpets.com/coupons",
    name: "Pet Coupons & Special Deals | Sierra Fish & Pets Renton",
    description:
      "Save on pet supplies, dog & cat food, aquarium tanks, and reptile care with exclusive online and in-store coupons from Sierra Fish & Pets in Renton, WA.",
    pageType: ["WebPage", "CollectionPage"],
    breadcrumbs: [
      { name: "Home", item: "https://www.sierrafishandpets.com" },
      { name: "Coupons & Deals", item: "https://www.sierrafishandpets.com/coupons" },
    ],
    abstract:
      "Active promo codes, online checkout coupons, and in-store savings on pet food, aquarium equipment, reptile supplies, and small pet essentials at Sierra Fish & Pets in Renton, WA.",
    keywords: [
      "pet coupons Renton WA",
      "aquarium discount codes",
      "dog food coupons",
      "pet supply promo codes",
      "Sierra Fish & Pets deals",
    ],
    about: [
      {
        "@type": "Thing",
        name: "Pet Supply Coupons & Promo Codes",
        description:
          "Percentage and fixed-amount discount codes redeemable on qualifying pet supply orders at Sierra Fish & Pets.",
      },
    ],
    definedTerms: [
      "Pet Supply Coupons",
      "Promotional Discount Codes",
      "Minimum Purchase Threshold",
      "Category-Eligible Savings",
      "In-Store & Online Deals",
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
