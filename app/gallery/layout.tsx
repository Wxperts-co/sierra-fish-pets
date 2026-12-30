import React from "react";
import type { Metadata } from "next";
import { buildInnerPageSchema } from "@/lib/pageSchema";

export const metadata: Metadata = {
  title: "Gallery Pet Shop Seattle WA | Sierra Fish & Pets",
  description:
    "Sierra Fish and Pets invites Seattle families to explore their vibrant store gallery displaying healthy animals, custom aquariums, and quality supplies.",
  keywords: [
    "Pet Shop Seattle WA",
    "Best Pet Shop Seattle WA",
    "Bird shop Seattle WA",
    "pet food store Seattle WA",
    "pet food supplies Seattle WA",
  ],
  alternates: {
    canonical: "https://www.sierrafishandpets.com/gallery",
  },
  openGraph: {
    title: "Gallery Pet Shop Seattle WA | Sierra Fish & Pets",
    description:
      "Sierra Fish and Pets invites Seattle families to explore their vibrant store gallery displaying healthy animals, custom aquariums, and quality supplies.",
    url: "https://www.sierrafishandpets.com/gallery",
    siteName: "Sierra Fish & Pets",
    images: [
      {
        url: "https://www.sierrafishandpets.com/images/banner/shophero3.png",
        width: 1200,
        height: 630,
        alt: "Photo Gallery - Sierra Fish & Pets",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gallery Pet Shop Seattle WA | Sierra Fish & Pets",
    description:
      "Sierra Fish and Pets invites Seattle families to explore their vibrant store gallery displaying healthy animals, custom aquariums, and quality supplies.",
    images: ["https://www.sierrafishandpets.com/images/banner/shophero3.png"],
  },
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://www.sierrafishandpets.com/gallery#webpage",
        url: "https://www.sierrafishandpets.com/gallery",
        name: "Gallery Pet Shop Seattle WA | Sierra Fish & Pets",
        description:
          "Sierra Fish and Pets invites Seattle families to explore their vibrant store gallery displaying healthy animals, custom aquariums, and quality supplies.",
        about: [
          {
            "@type": "Thing",
            name: "Store Gallery",
            description:
              "Visual showcase of the pet shop interior, healthy animals, and custom aquarium setups.",
          },
          {
            "@type": "Thing",
            name: "Aquatic Life",
            description:
              "Freshwater and saltwater fish displayed within the store gallery.",
          },
          {
            "@type": "Thing",
            name: "Pets and Animals",
            description:
              "Various pet species showcased in the retail store environment.",
          },
          {
            "@type": "Thing",
            name: "Custom Aquariums",
            description:
              "Display of aquatic installations and aquascaping designs.",
          },
          {
            "@type": "Thing",
            name: "Pet Supplies",
            description:
              "Quality retail supplies and accessories available at Sierra Fish and Pets.",
          },
        ],
        abstract:
          "The gallery page for Sierra Fish and Pets offers Seattle families a visual tour of the retail store, highlighting healthy animals, custom aquariums, freshwater and saltwater fish, and quality pet supplies. It serves as an interactive photographic showcase of the premier pet destination in Renton, WA.",
        keywords: [
          "Gallery",
          "Pet Shop",
          "Seattle WA",
          "Sierra Fish & Pets",
          "Aquarium",
          "Freshwater Fish",
          "Saltwater Fish",
          "Reptiles",
          "Birds",
          "Small Animals",
          "Store Tour",
          "Renton",
        ],
        mentions: [
          { "@type": "Organization", name: "Sierra Fish & Pets" },
          { "@type": "City", name: "Seattle" },
          { "@type": "City", name: "Renton" },
          { "@type": "AdministrativeArea", name: "WA" },
          { "@type": "Thing", name: "Gallery" },
          { "@type": "Thing", name: "Store" },
          { "@type": "Thing", name: "Dog" },
          { "@type": "Thing", name: "Cat" },
          { "@type": "Thing", name: "Fish" },
          { "@type": "Thing", name: "Reptiles" },
          { "@type": "Thing", name: "Bird" },
          { "@type": "Thing", name: "Small Pet" },
          { "@type": "Thing", name: "Gift cards" },
          { "@type": "Thing", name: "Coupons" },
          { "@type": "Thing", name: "Flyers" },
          { "@type": "Thing", name: "Customer Stories" },
          { "@type": "Thing", name: "FAQ's" },
          { "@type": "Service", name: "Aquarium Services" },
          { "@type": "Service", name: "Aquarium Consulting & Design" },
          { "@type": "Thing", name: "Aquarium Philosophy" },
          { "@type": "Service", name: "Aquarium Installation" },
          { "@type": "Thing", name: "Aqua Jet Water Cleaning System" },
          { "@type": "Service", name: "Aquarium Water Testing" },
          { "@type": "Thing", name: "Fish of the Month Club" },
          { "@type": "Service", name: "Pet Nails and Wing Trim" },
          { "@type": "Service", name: "Store Tour & Loyalty Program" },
          { "@type": "Event", name: "Dog Adoption Events" },
          { "@type": "Service", name: "Special Order Animals" },
          { "@type": "Thing", name: "Brands" },
          { "@type": "Thing", name: "All Brands" },
          { "@type": "Thing", name: "Dog Brands" },
          { "@type": "Thing", name: "Cat Brands" },
          { "@type": "Thing", name: "Aquatic Brands" },
          { "@type": "Thing", name: "Reptile Brands" },
          { "@type": "Organization", name: "Instagram" },
          { "@type": "Organization", name: "Facebook" },
          { "@type": "Organization", name: "YouTube" },
          { "@type": "Organization", name: "Yelp" },
          { "@type": "City", name: "Kent" },
          { "@type": "City", name: "Tukwila" },
          { "@type": "City", name: "SeaTac" },
          { "@type": "City", name: "Covington" },
          { "@type": "City", name: "Newcastle" },
          { "@type": "City", name: "Bellevue" },
          { "@type": "City", name: "Des Moines" },
          { "@type": "City", name: "Maple Valley" },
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
        breadcrumb: { "@id": "https://www.sierrafishandpets.com/gallery#breadcrumb" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.sierrafishandpets.com/gallery#breadcrumb",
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
            name: "Gallery",
            item: "https://www.sierrafishandpets.com/gallery",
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
