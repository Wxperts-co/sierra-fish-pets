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
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.sierrafishandpets.com/coupons#webpage",
        url: "https://www.sierrafishandpets.com/coupons",
        name: "Pet Coupons & Special Deals | Sierra Fish & Pets Renton",
        description:
          "Save on pet supplies, dog & cat food, aquarium tanks, and reptile care with exclusive online and in-store coupons from Sierra Fish & Pets in Renton, WA.",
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
        breadcrumb: { "@id": "https://www.sierrafishandpets.com/coupons#breadcrumb" },
        mainEntity: { "@id": "https://www.sierrafishandpets.com/#localbusiness" },
        about: [
          {
            "@type": "DefinedTerm",
            name: "Pet Coupons and Special Offers",
            description:
              "Exclusive printable in-store pet supply and aquatic coupons helping customers save on various pet and fish care products.",
          },
          {
            "@type": "Service",
            name: "In-Store Pet Supply Savings",
            description:
              "Redeemable promotional discounts offered by Sierra Fish & Pets for pet owners visiting the retail location.",
          },
          {
            "@type": "Thing",
            name: "Aquatic Products",
            description:
              "Specialized discounts covering fish, aquarium tanks, and aquatic supplies.",
          },
          {
            "@type": "Thing",
            name: "Pet Supplies",
            description:
              "Discounted merchandise for dogs, cats, reptiles, and other companion animals.",
          },
        ],
        abstract:
          "This page provides exclusive printable in-store pet supply and aquatic coupons from Sierra Fish & Pets, enabling customers in Renton and surrounding areas to save on pet care merchandise, fish, and aquarium products. Visitors can access promotional offers online and present them during checkout at the physical retail store. The page highlights store operational hours, accepted payment methods, and local family-owned pet expertise.",
        keywords: [
          "Pet Coupons",
          "Special Deals",
          "Pet Supplies",
          "Aquatic Products",
          "Printable Coupons",
          "In-Store Coupons",
          "Sierra Fish & Pets",
          "Renton",
          "WA",
        ],
        mentions: [
          { "@type": "Organization", name: "Sierra Fish & Pets" },
          { "@type": "Organization", name: "Instagram" },
          { "@type": "Organization", name: "Facebook" },
          { "@type": "Organization", name: "YouTube" },
          { "@type": "Organization", name: "Yelp" },
          { "@type": "Service", name: "Aquarium Services" },
          { "@type": "Service", name: "Aquarium Consulting & Design" },
          { "@type": "Service", name: "Aquarium Philosophy" },
          { "@type": "Service", name: "Aquarium Installation" },
          { "@type": "Service", name: "Aqua Jet Water Cleaning System" },
          { "@type": "Service", name: "Aquarium Water Testing" },
          { "@type": "Service", name: "Fish of the Month Club" },
          { "@type": "Service", name: "Pet Nails and Wing Trim" },
          { "@type": "Service", name: "Store Tour & Loyalty Program" },
          { "@type": "Service", name: "Dog Adoption Events" },
          { "@type": "Service", name: "Special Order Animals" },
          { "@type": "DefinedTerm", name: "Aquarium Setup" },
          { "@type": "DefinedTerm", name: "Aqua Jet Cleaning System" },
          { "@type": "DefinedTerm", name: "Pet Adoption Events" },
          { "@type": "DefinedTerm", name: "In-Store Events" },
          { "@type": "DefinedTerm", name: "Track Order" },
          { "@type": "DefinedTerm", name: "Returns & Refunds" },
          { "@type": "DefinedTerm", name: "Shipping Info" },
          { "@type": "DefinedTerm", name: "Gift Cards" },
          { "@type": "City", name: "Renton" },
          { "@type": "City", name: "Sacramento" },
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
          { "@type": "DefinedTerm", name: "Visa" },
          { "@type": "DefinedTerm", name: "Mastercard" },
          { "@type": "Organization", name: "Sierra Fish & Products" },
          { "@type": "DefinedTerm", name: "Pet Coupons" },
          { "@type": "DefinedTerm", name: "Special Deals" },
          { "@type": "DefinedTerm", name: "Pet Supplies" },
          { "@type": "DefinedTerm", name: "Aquatic Products" },
          { "@type": "DefinedTerm", name: "Printable Coupons" },
          { "@type": "DefinedTerm", name: "In-Store Coupons" },
          { "@type": "DefinedTerm", name: "Website" },
          { "@type": "DefinedTerm", name: "Official Website" },
          { "@type": "DefinedTerm", name: "Checkout" },
          { "@type": "DefinedTerm", name: "Retail Location" },
          { "@type": "DefinedTerm", name: "Physical Store" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.sierrafishandpets.com/coupons#breadcrumb",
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
            name: "Coupons & Special Offers",
            item: "https://www.sierrafishandpets.com/coupons",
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
