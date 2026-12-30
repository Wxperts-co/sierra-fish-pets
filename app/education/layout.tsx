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
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.sierrafishandpets.com/education#webpage",
        url: "https://www.sierrafishandpets.com/education",
        name: "Sierra Edu: Pet Care Guides & Tips | Sierra Fish & Pets",
        description:
          "Learn pet care, aquarium setup, nutrition tips, and reptile habitat management with Sierra Edu educational guides from Sierra Fish & Pets in Renton, WA.",
        about: [
          {
            "@type": "DefinedTerm",
            name: "Pet Care Guides",
            description:
              "Educational resources and comprehensive care guides covering dogs, cats, aquatic life, reptiles, birds, and small animals provided by Sierra Fish & Pets.",
          },
          {
            "@type": "DefinedTerm",
            name: "Aquarium Education",
            description:
              "Expert guides on setting up freshwater aquariums, selecting fish types, managing water changes, and caring for live plants and aquatic species.",
          },
          {
            "@type": "DefinedTerm",
            name: "Reptile Care",
            description:
              "Detailed care instructions and habitat management guidance for purchasing and maintaining reptiles, aquatic turtles, box turtles, bearded dragons, and snakes.",
          },
          {
            "@type": "DefinedTerm",
            name: "Bird Care Guides",
            description:
              "Foundational educational materials regarding basic bird care, safe foods to avoid, and training techniques for pet bird owners.",
          },
          {
            "@type": "DefinedTerm",
            name: "Small Animal Care",
            description:
              "Husbandry guides and wellness tips for chinchillas, gerbils, guinea pigs, hamsters, rabbits, rats, and other small pets.",
          },
        ],
        abstract:
          "The Sierra Edu page serves as a comprehensive educational hub offered by Sierra Fish & Pets, providing structured pet care guides, aquarium setup tutorials, reptile habitat management instructions, and avian and small animal husbandry tips for pet owners in Renton, WA.",
        keywords: [
          "Sierra Edu",
          "Pet Care Guides",
          "Aquarium Education",
          "Reptile Care",
          "Bird Care",
          "Small Animal Care",
          "Puppy Care Basics",
          "Dog Nutrition Guide",
          "Cat Care",
          "Freshwater Aquarium",
        ],
        mentions: [
          { "@type": "Organization", name: "Sierra Fish & Pets" },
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
          { "@type": "DefinedTerm", name: "Sierra Edu" },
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
          { "@type": "DefinedTerm", name: "Gallery" },
          { "@type": "DefinedTerm", name: "Gift cards" },
          { "@type": "DefinedTerm", name: "Coupons" },
          { "@type": "DefinedTerm", name: "Flyers" },
          { "@type": "DefinedTerm", name: "Customer Stories" },
          { "@type": "DefinedTerm", name: "FAQ's" },
          { "@type": "DefinedTerm", name: "Pet Store Policies" },
          { "@type": "DefinedTerm", name: "Affiliate Program" },
          { "@type": "DefinedTerm", name: "Customer Service" },
          { "@type": "DefinedTerm", name: "Track Order" },
          { "@type": "DefinedTerm", name: "Returns & Refunds" },
          { "@type": "DefinedTerm", name: "Shipping Info" },
          { "@type": "DefinedTerm", name: "Pet Store Locator" },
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
          { "@type": "Organization", name: "Instagram" },
          { "@type": "Organization", name: "Facebook" },
          { "@type": "Organization", name: "YouTube" },
          { "@type": "Organization", name: "Yelp" },
          { "@type": "Service", name: "Rewards" },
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
        breadcrumb: { "@id": "https://www.sierrafishandpets.com/education#breadcrumb" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.sierrafishandpets.com/education#breadcrumb",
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
            name: "Education",
            item: "https://www.sierrafishandpets.com/education",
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
