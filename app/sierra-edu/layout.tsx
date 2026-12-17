import React from "react";
import type { Metadata } from "next";
import { buildInnerPageSchema } from "@/lib/pageSchema";

export const metadata: Metadata = {
  title: "Sierra Edu: Pet Care Guides & Tips | Sierra Fish & Pets",
  description:
    "Learn pet care, aquarium setup, nutrition tips, and reptile habitat management with Sierra Edu educational guides from Sierra Fish & Pets in Renton, WA.",
  alternates: {
    canonical: "https://www.sierrafishandpets.com/education",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function SierraEduLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = buildInnerPageSchema({
    url: "https://www.sierrafishandpets.com/sierra-edu",
    name: "Sierra Edu: Pet Care Guides & Tips | Sierra Fish & Pets",
    description:
      "Learn pet care, aquarium setup, nutrition tips, and reptile habitat management with Sierra Edu educational guides from Sierra Fish & Pets in Renton, WA.",
    pageType: ["WebPage", "CollectionPage"],
    breadcrumbs: [
      { name: "Home", item: "https://www.sierrafishandpets.com" },
      { name: "Sierra Edu", item: "https://www.sierrafishandpets.com/sierra-edu" },
    ],
    abstract:
      "Sierra Edu care guides and species-specific husbandry resources covering betta fish, axolotls, aquatic turtles, box turtles, chinchillas, guinea pigs, boas, and aquarium maintenance checklists.",
    keywords: [
      "Sierra Edu",
      "betta fish care",
      "axolotl care",
      "aquatic turtle care",
      "freshwater aquarium checklist",
      "pet care guides Renton WA",
    ],
    about: [
      {
        "@type": "Thing",
        name: "Sierra Edu Care Sheets",
        description:
          "Detailed species care sheets and aquarium maintenance education from Sierra Fish & Pets.",
      },
    ],
    definedTerms: [
      "Sierra Edu",
      "Freshwater Aquarium Checklist",
      "Aquarium Water Change",
      "Betta Fish Care",
      "Axolotl Husbandry",
      "Aquatic Turtle Habitat",
      "Small Pet Nutrition",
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
