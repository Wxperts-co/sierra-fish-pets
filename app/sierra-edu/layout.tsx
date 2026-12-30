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
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.sierrafishandpets.com/sierra-edu#webpage",
        url: "https://www.sierrafishandpets.com/sierra-edu",
        name: "Sierra Edu: Pet Care Guides & Tips | Sierra Fish & Pets",
        description:
          "Learn pet care, aquarium setup, nutrition tips, and reptile habitat management with Sierra Edu educational guides from Sierra Fish & Pets in Renton, WA.",
        about: [
          {
            "@type": "DefinedTerm",
            name: "Dog Care Guides",
            description:
              "Educational guides covering puppy care basics, nutrition, training essentials, and vaccination schedules for dogs.",
          },
          {
            "@type": "DefinedTerm",
            name: "Cat Care Guides",
            description:
              "Informational resources providing essential care instructions and kitten litter training tips for cats.",
          },
          {
            "@type": "DefinedTerm",
            name: "Aquarium Education",
            description:
              "Comprehensive resources on setting up freshwater aquariums, fish types, checklists, and specialized aquatic care.",
          },
          {
            "@type": "DefinedTerm",
            name: "Reptile Care Care Guides",
            description:
              "Detailed care instructions for reptiles including turtles, bearded dragons, boas, corn snakes, and scorpions.",
          },
          {
            "@type": "DefinedTerm",
            name: "Bird Care Guides",
            description:
              "Informational guidelines covering basic avian care, safe foods to avoid, and training techniques for pet birds.",
          },
          {
            "@type": "DefinedTerm",
            name: "Small Animal Care",
            description:
              "Care instructions and husbandry guidelines for small pets including chinchillas, gerbils, guinea pigs, hamsters, rabbits, and rats.",
          },
        ],
        abstract:
          "The Sierra Edu portal by Sierra Fish & Pets provides comprehensive educational guides and tips for pet owners in Renton, WA. It covers dog and cat care, aquarium setup and maintenance, reptile habitat management, bird care, and small animal husbandry to ensure optimal health and pet wellness.",
        keywords: [
          "Dog Care Guides",
          "Puppy Care Basics",
          "Dog Nutrition Guide",
          "Dog Training Essentials",
          "Dog Vaccination Schedule",
          "Cat Care Guides",
          "Cat Care Litter Train Kitten",
          "Aquarium Education",
          "Setting Up A FW Aquarium",
          "Types Of FW Fish",
          "FW Aquarium Checklist",
          "FW Care",
          "Goldfish In A Fishbowl",
          "Betta Fish Care",
          "Aquarium Water Change",
          "Live Plant Care",
          "Axolotl Care",
          "Reptile Care",
          "Purchasing Reptiles",
          "Aquatic Turtle Care",
          "Box Turtle Care",
          "Bearded Dragon Care",
          "Boa Care",
          "Corn Snake Care",
          "Emperor Scorpion Care",
          "Bird Care Guides",
          "Basic Bird Care",
          "Bird Foods To Avoid",
          "Bird Training",
          "Small Animal Care",
          "Chinchilla Care",
          "Gerbil Care",
          "Guinea Pig Care",
          "Hamster Care",
          "Rabbit Care",
          "Rat Care",
          "Renton",
          "WA",
        ],
        mentions: [
          {
            "@type": "Organization",
            name: "Sierra Fish & Pets",
            url: "https://www.sierrafishandpets.com",
          },
          { "@type": "DefinedTerm", name: "Dog Care Guides" },
          { "@type": "DefinedTerm", name: "Puppy Care Basics" },
          { "@type": "DefinedTerm", name: "Dog Nutrition Guide" },
          { "@type": "DefinedTerm", name: "Dog Training Essentials" },
          { "@type": "DefinedTerm", name: "Dog Vaccination Schedule" },
          { "@type": "DefinedTerm", name: "Cat Care Guides" },
          { "@type": "DefinedTerm", name: "Cat Care Litter Train Kitten" },
          { "@type": "DefinedTerm", name: "Aquarium Education" },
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
          {
            "@type": "Organization",
            name: "Instagram",
            url: "https://www.instagram.com/accounts/login/?next=%2Fsierraspetswa%2F&source=omni_redirect",
          },
          {
            "@type": "Organization",
            name: "Facebook",
            url: "https://www.facebook.com/SierraFishandPets/",
          },
          {
            "@type": "Organization",
            name: "YouTube",
            url: "https://www.youtube.com/channel/UCniMRwcin9mKyM7AKFc8pwA",
          },
          {
            "@type": "Organization",
            name: "Yelp",
            url: "https://www.yelp.com/biz/sierra-fish-and-pets-renton",
          },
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
        breadcrumb: { "@id": "https://www.sierrafishandpets.com/sierra-edu#breadcrumb" },
        mainEntity: { "@id": "https://www.sierrafishandpets.com/#localbusiness" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.sierrafishandpets.com/sierra-edu#breadcrumb",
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
            name: "Sierra Edu",
            item: "https://www.sierrafishandpets.com/sierra-edu",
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
