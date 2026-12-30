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
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.sierrafishandpets.com/flyers#webpage",
        url: "https://www.sierrafishandpets.com/flyers",
        name: "Weekly Pet Store Flyers & Deals | Sierra Fish & Pets",
        description:
          "View weekly flyers, discounts, and sales on pet supplies, fish food, aquariums, and accessories at Sierra Fish & Pets in Renton, WA.",
        about: [
          {
            "@type": "DefinedTerm",
            name: "Weekly Flyers",
            description:
              "Current weekly promotional flyers and sales circulars published by Sierra Fish & Pets for local retail customers.",
          },
          {
            "@type": "DefinedTerm",
            name: "Promotional Pet Deals",
            description:
              "Discounted pricing and special offers on pet supplies, accessories, and featured animals available while supplies last.",
          },
          {
            "@type": "Service",
            name: "In-Store & Online Specials",
            description:
              "Value-saving programs providing customers access to discounted pet care products and featured merchandise.",
          },
          {
            "@type": "DefinedTerm",
            name: "Pet Store Sales",
            description:
              "Retail promotions and seasonal discounts on pet food, aquariums, and related merchandise at the Renton location.",
          },
        ],
        abstract:
          "The Weekly Pet Store Flyers & Deals page on Sierra Fish & Pets provides customers with access to current promotional sales circulars, special discounts on pet supplies, and featured product offers. Designed to inform shoppers of active in-store and online bargains, this page enables visitors to download the latest flyers for use at the Renton, Washington retail location.",
        keywords: [
          "Weekly Flyers",
          "Pet Store Deals",
          "Promotional Pet Sales",
          "Pet Supplies Discounts",
          "Sierra Fish & Pets",
          "Renton WA Pet Store",
          "In-Store Specials",
          "Featured Pets",
        ],
        mentions: [
          { "@type": "Organization", name: "Sierra Fish & Pets" },
          { "@type": "Organization", name: "Instagram" },
          { "@type": "Organization", name: "Facebook" },
          { "@type": "Organization", name: "YouTube" },
          { "@type": "Organization", name: "Yelp" },
          { "@type": "DefinedTerm", name: "Weekly Flyers" },
          { "@type": "DefinedTerm", name: "Promotional Deals" },
          { "@type": "DefinedTerm", name: "Holiday Store Hours" },
          { "@type": "DefinedTerm", name: "Shop All" },
          { "@type": "Service", name: "Aquarium Services" },
          { "@type": "Service", name: "Aquarium Consulting & Design" },
          { "@type": "DefinedTerm", name: "Aquarium Philosophy" },
          { "@type": "Service", name: "Aquarium Installation" },
          { "@type": "Service", name: "Aqua Jet Water Cleaning System" },
          { "@type": "Service", name: "Aquarium Water Testing" },
          { "@type": "Service", name: "Fish of the Month Club" },
          { "@type": "Service", name: "Pet Nails and Wing Trim" },
          { "@type": "Service", name: "Store Tour & Loyalty Program" },
          { "@type": "Service", name: "Dog Adoption Events" },
          { "@type": "Service", name: "Special Order Animals" },
          { "@type": "DefinedTerm", name: "Brands" },
          { "@type": "DefinedTerm", name: "Dog Brands" },
          { "@type": "DefinedTerm", name: "Cat Brands" },
          { "@type": "DefinedTerm", name: "Aquatic Brands" },
          { "@type": "DefinedTerm", name: "Reptile Brands" },
          { "@type": "DefinedTerm", name: "Event calendar" },
          { "@type": "DefinedTerm", name: "Bird Arrivals" },
          { "@type": "DefinedTerm", name: "Freshwater Arrivals" },
          { "@type": "DefinedTerm", name: "Saltwater Arrivals" },
          { "@type": "DefinedTerm", name: "Reptile Arrivals" },
          { "@type": "DefinedTerm", name: "Small Animal Arrivals" },
          { "@type": "DefinedTerm", name: "Cat Arrivals" },
          { "@type": "DefinedTerm", name: "Dog Care Guides" },
          { "@type": "DefinedTerm", name: "Puppy Care Basics" },
          { "@type": "DefinedTerm", name: "Dog Nutrition Guide" },
          { "@type": "DefinedTerm", name: "Dog Training Essentials" },
          { "@type": "DefinedTerm", name: "Dog Vaccination Schedule" },
          { "@type": "DefinedTerm", name: "Cat Care Guides" },
          { "@type": "DefinedTerm", name: "Cat Care Litter Train" },
          { "@type": "DefinedTerm", name: "Kitten Aquarium Education" },
          { "@type": "DefinedTerm", name: "Setting Up A FW Aquarium" },
          { "@type": "DefinedTerm", name: "Types Of FW Fish" },
          { "@type": "DefinedTerm", name: "FW Aquarium Checklist" },
          { "@type": "DefinedTerm", name: "FW Care" },
          { "@type": "DefinedTerm", name: "Goldfish In A Fishbowl" },
          { "@type": "DefinedTerm", name: "Betta Fish Care" },
          { "@type": "DefinedTerm", name: "Aquarium Water Change" },
          { "@type": "DefinedTerm", name: "Live Plant Care" },
          { "@type": "DefinedTerm", name: "Axolotl Care" },
          { "@type": "DefinedTerm", name: "Reptile Care" },
          { "@type": "DefinedTerm", name: "Purchasing Reptiles" },
          { "@type": "DefinedTerm", name: "Aquatic Turtle Care" },
          { "@type": "DefinedTerm", name: "Box Turtle Care" },
          { "@type": "DefinedTerm", name: "Bearded Dragon Care" },
          { "@type": "DefinedTerm", name: "Boa Care" },
          { "@type": "DefinedTerm", name: "Corn Snake Care" },
          { "@type": "DefinedTerm", name: "Emperor Scorpion Care" },
          { "@type": "DefinedTerm", name: "Bird Care Guides" },
          { "@type": "DefinedTerm", name: "Basic Bird Care" },
          { "@type": "DefinedTerm", name: "Bird Foods To Avoid" },
          { "@type": "DefinedTerm", name: "Bird Training" },
          { "@type": "DefinedTerm", name: "Small Animal Care" },
          { "@type": "DefinedTerm", name: "Chinchilla Care" },
          { "@type": "DefinedTerm", name: "Gerbil Care" },
          { "@type": "DefinedTerm", name: "Guinea Pig Care" },
          { "@type": "DefinedTerm", name: "Hamster Care" },
          { "@type": "DefinedTerm", name: "Rabbit Care" },
          { "@type": "DefinedTerm", name: "Rat Care" },
          { "@type": "DefinedTerm", name: "Gallery" },
          { "@type": "DefinedTerm", name: "Gift cards" },
          { "@type": "DefinedTerm", name: "Coupons" },
          { "@type": "DefinedTerm", name: "Flyers" },
          { "@type": "DefinedTerm", name: "Customer Stories" },
          { "@type": "DefinedTerm", name: "FAQ's" },
          { "@type": "DefinedTerm", name: "Weekly Flyers & Specials" },
          { "@type": "DefinedTerm", name: "Corporate About Us" },
          { "@type": "DefinedTerm", name: "Careers" },
          { "@type": "DefinedTerm", name: "Brands We Carry" },
          { "@type": "DefinedTerm", name: "Pet Store Policies" },
          { "@type": "DefinedTerm", name: "Affiliate Program" },
          { "@type": "DefinedTerm", name: "Customer Service" },
          { "@type": "DefinedTerm", name: "Track Order" },
          { "@type": "DefinedTerm", name: "Returns & Refunds" },
          { "@type": "DefinedTerm", name: "Shipping Info" },
          { "@type": "DefinedTerm", name: "Pet Store Locator" },
          { "@type": "Service", name: "Aquarium Setup" },
          { "@type": "Service", name: "Aqua Jet Cleaning System" },
          { "@type": "Service", name: "Pet Adoption Events" },
          { "@type": "Service", name: "In-Store Events" },
          { "@type": "City", name: "Renton" },
          { "@type": "State", name: "WA" },
          { "@type": "City", name: "Kent" },
          { "@type": "City", name: "Tukwila" },
          { "@type": "City", name: "SeaTac" },
          { "@type": "City", name: "Covington" },
          { "@type": "City", name: "Newcastle" },
          { "@type": "City", name: "Bellevue" },
          { "@type": "City", name: "Seattle" },
          { "@type": "City", name: "Des Moines" },
          { "@type": "City", name: "Maple Valley" },
          { "@type": "DefinedTerm", name: "Contact Us" },
          { "@type": "DefinedTerm", name: "Blogs" },
          { "@type": "DefinedTerm", name: "Rewards" },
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
        breadcrumb: { "@id": "https://www.sierrafishandpets.com/flyers#breadcrumb" },
        mainEntity: { "@id": "https://www.sierrafishandpets.com/flyers#service" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.sierrafishandpets.com/flyers#breadcrumb",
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
            name: "Weekly Flyers",
            item: "https://www.sierrafishandpets.com/flyers",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://www.sierrafishandpets.com/flyers#service",
        name: "Weekly Pet Store Flyers & Promotional Deals",
        description:
          "Current weekly flyers and promotional deals on a wide range of pet supplies and featured animals at Sierra Fish & Pets.",
        serviceType: "Pet Retail Promotions & Weekly Flyers",
        provider: { "@id": "https://www.sierrafishandpets.com/#localbusiness" },
        areaServed: [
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
