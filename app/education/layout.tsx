import React from "react";
import type { Metadata } from "next";
import { buildInnerPageSchema } from "@/lib/pageSchema";

export const metadata: Metadata = {
  title: "Sierra Edu: Pet Care Guides & Tips | Sierra Fish & Pets",
  description:
    "Learn pet care, aquarium setup, nutrition tips, and reptile habitat management with Sierra Edu educational guides from Sierra Fish & Pets in Renton, WA.",
  keywords: [
    "sierra edu",
    "pet education guides",
    "aquarium care tutorials",
    "pet care tips renton wa",
    "reptile habitat guide",
    "sierra fish and pets education",
  ],
  alternates: {
    canonical: "https://www.sierrafishandpets.com/education",
  },
  openGraph: {
    title: "Sierra Edu: Pet Care Guides & Tips | Sierra Fish & Pets",
    description:
      "Learn pet care, aquarium setup, nutrition tips, and reptile habitat management with Sierra Edu educational guides from Sierra Fish & Pets in Renton, WA.",
    url: "https://www.sierrafishandpets.com/education",
    siteName: "Sierra Fish & Pets",
    images: [
      {
        url: "https://www.sierrafishandpets.com/images/banner/shophero3.png",
        width: 1200,
        height: 630,
        alt: "Sierra Edu - Sierra Fish & Pets",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sierra Edu: Pet Care Guides & Tips | Sierra Fish & Pets",
    description:
      "Learn pet care, aquarium setup, nutrition tips, and reptile habitat management with Sierra Edu educational guides from Sierra Fish & Pets in Renton, WA.",
    images: ["https://www.sierrafishandpets.com/images/banner/shophero3.png"],
  },
};

export default function EducationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = buildInnerPageSchema({
    url: "https://www.sierrafishandpets.com/education",
    name: "Sierra Edu: Pet Care Guides & Tips | Sierra Fish & Pets",
    description:
      "Learn pet care, aquarium setup, nutrition tips, and reptile habitat management with Sierra Edu educational guides from Sierra Fish & Pets in Renton, WA.",
    pageType: ["WebPage", "CollectionPage"],
    breadcrumbs: [
      { name: "Home", item: "https://www.sierrafishandpets.com" },
      { name: "Sierra Edu", item: "https://www.sierrafishandpets.com/education" },
    ],
    abstract:
      "Sierra Edu is the pet care education hub of Sierra Fish & Pets in Renton, WA, offering species-specific care sheets and husbandry guides for freshwater fish, axolotls, turtles, reptiles, small mammals, dogs, and cats.",
    keywords: [
      "Sierra Edu",
      "pet education guides",
      "aquarium care tutorials",
      "pet care tips Renton WA",
      "reptile habitat guide",
      "animal husbandry care sheets",
    ],
    about: [
      {
        "@type": "Thing",
        name: "Pet Care & Aquarium Education",
        description:
          "Practical care sheets covering aquarium cycling, water changes, reptile lighting, small pet nutrition, and companion animal wellness.",
      },
    ],
    definedTerms: [
      "Sierra Edu",
      "Species Care Sheets",
      "Aquarium Water Chemistry",
      "Reptile Habitat Management",
      "Small Mammal Husbandry",
      "Pet Nutrition Education",
      "Responsible Pet Ownership",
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
