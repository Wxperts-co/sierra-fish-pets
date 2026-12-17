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
  const jsonLd = buildInnerPageSchema({
    url: "https://www.sierrafishandpets.com/gallery",
    name: "Gallery Pet Shop Renton & Seattle WA | Sierra Fish & Pets",
    description:
      "Sierra Fish and Pets invites Renton and Seattle families to explore their vibrant store gallery displaying healthy animals, custom aquariums, and quality supplies.",
    pageType: ["WebPage", "CollectionPage"],
    breadcrumbs: [
      { name: "Home", item: "https://www.sierrafishandpets.com" },
      { name: "Gallery", item: "https://www.sierrafishandpets.com/gallery" },
    ],
    abstract:
      "Photo gallery showcasing Sierra Fish & Pets in Renton, Washington, featuring custom freshwater and saltwater aquariums, tropical fish walls, reptiles, birds, small animals, and in-store pet supplies.",
    keywords: [
      "Sierra Fish & Pets gallery",
      "Renton pet shop photos",
      "custom aquarium gallery",
      "tropical fish wall Renton WA",
      "Seattle pet shop gallery",
    ],
    about: [
      {
        "@type": "Thing",
        name: "Store & Livestock Photo Gallery",
        description:
          "Visual tour of Sierra Fish & Pets aquarium displays, tropical fish sections, reptile terrariums, and store aisles in Renton, WA.",
      },
    ],
    definedTerms: [
      "Store Photo Gallery",
      "Aquarium Showcase",
      "Tropical Fish Section",
      "Saltwater Reef Displays",
      "Reptile Terrarium Exhibits",
      "Bird & Small Pet Habitats",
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
