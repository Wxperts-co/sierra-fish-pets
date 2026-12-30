import React from "react";
import type { Metadata } from "next";
import { CANONICAL_ORG_ID, REGIONAL_AREA_SERVED } from "@/lib/organizationSchema";
import { buildInnerPageSchema } from "@/lib/pageSchema";

export const metadata: Metadata = {
  title: "Special Order Pets & Rare Fish | Sierra Fish & Pets",
  description:
    "Special order rare freshwater & saltwater fish, exotic reptiles, and birds in Renton, WA with custom sourcing and healthy arrivals at Sierra Fish & Pets.",
  keywords: [
    "special order pets renton wa",
    "rare fish special order",
    "exotic reptiles renton",
    "custom pet sourcing",
    "sierra fish and pets special orders",
    "special order tropical fish",
  ],
  alternates: {
    canonical: "https://www.sierrafishandpets.com/special-order-animals",
  },
  openGraph: {
    title: "Special Order Pets & Rare Fish | Sierra Fish & Pets",
    description:
      "Special order rare freshwater & saltwater fish, exotic reptiles, and birds in Renton, WA with custom sourcing and healthy arrivals at Sierra Fish & Pets.",
    url: "https://www.sierrafishandpets.com/special-order-animals",
    siteName: "Sierra Fish & Pets",
    images: [
      {
        url: "https://www.sierrafishandpets.com/images/services/s1.png",
        width: 1200,
        height: 630,
        alt: "Special Order Pets & Rare Fish - Sierra Fish & Pets",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Special Order Pets & Rare Fish | Sierra Fish & Pets",
    description:
      "Special order rare freshwater & saltwater fish, exotic reptiles, and birds in Renton, WA with custom sourcing and healthy arrivals at Sierra Fish & Pets.",
    images: ["https://www.sierrafishandpets.com/images/services/s1.png"],
  },
};

export default function SpecialOrderAnimalsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.sierrafishandpets.com/special-order-animals#webpage",
        url: "https://www.sierrafishandpets.com/special-order-animals",
        name: "Special Order Pets & Rare Fish | Sierra Fish & Pets",
        description:
          "Special order rare freshwater & saltwater fish, exotic reptiles, and birds in Renton, WA with custom sourcing and healthy arrivals at Sierra Fish & Pets.",
        about: [
          {
            "@type": "Service",
            name: "Special Order Animals",
            description:
              "Custom pet sourcing and special ordering for rare live fish, exotic reptiles, and birds not available in standard retail inventory.",
          },
          {
            "@type": "Thing",
            name: "Ethical Sourcing",
            description:
              "Partnering with certified fish importers, ethical breeders nationwide, aviary specialists, and quarantine facilities.",
          },
          {
            "@type": "Thing",
            name: "Special Order Birds",
            description:
              "Hand-fed companion birds and aviary species including conures, cockatiels, parrots, macaws, canaries, finches, parakeets, lovebirds, and cockatoos.",
          },
          {
            "@type": "Thing",
            name: "Special Order Reptiles",
            description:
              "Captive-bred reptiles, geckos, snakes, chameleons, and tortoises from responsible domestic breeders.",
          },
          {
            "@type": "Place",
            name: "Renton, WA",
            description:
              "Local geographic destination in Washington where Sierra Fish & Pets provides special order pet sourcing.",
          },
        ],
        abstract:
          "Sierra Fish & Pets provides specialized custom ordering and sourcing for rare live freshwater and saltwater fish, exotic reptiles, and companion birds in Renton, WA. Through certified ethical breeders, aviary specialists, and quarantine facilities, customers can request specific species, sizes, and morphs with tailored pricing and expert care.",
        keywords: [
          "Special Order Animals",
          "Rare Fish",
          "Exotic Reptiles",
          "Special Order Birds",
          "Ethical Sourcing",
          "Renton, WA",
          "Custom Pet Species",
          "Sierra Fish & Pets",
        ],
        mentions: [
          { "@type": "Organization", name: "Sierra Fish & Pets" },
          { "@type": "City", name: "Renton" },
          { "@type": "State", name: "WA" },
          { "@type": "Service", name: "Special Order Animals" },
          { "@type": "Service", name: "Special Order Birds" },
          { "@type": "Service", name: "Special Order Reptiles" },
          { "@type": "Service", name: "Request Custom Order" },
          { "@type": "Thing", name: "Rare Live Fish" },
          { "@type": "Thing", name: "Custom Pet Species" },
          { "@type": "Thing", name: "Ethical Sourcing" },
          { "@type": "Thing", name: "Certified Fish Importers" },
          { "@type": "Thing", name: "Ethical Breeders" },
          { "@type": "Thing", name: "Aviary Specialists" },
          { "@type": "Thing", name: "Quarantine Facilities" },
          { "@type": "Thing", name: "Hand-Fed Companion Birds" },
          { "@type": "Thing", name: "Aviary Species" },
          { "@type": "Thing", name: "Conures" },
          { "@type": "Thing", name: "Green Cheek" },
          { "@type": "Thing", name: "Sun" },
          { "@type": "Thing", name: "Pineapple" },
          { "@type": "Thing", name: "Cockatiels" },
          { "@type": "Thing", name: "Pied" },
          { "@type": "Thing", name: "Pearl" },
          { "@type": "Thing", name: "Lutino" },
          { "@type": "Thing", name: "Parrots" },
          { "@type": "Thing", name: "Macaws" },
          { "@type": "Thing", name: "Canaries" },
          { "@type": "Thing", name: "Finches" },
          { "@type": "Thing", name: "Gouldian" },
          { "@type": "Thing", name: "Zebra" },
          { "@type": "Thing", name: "Parakeets" },
          { "@type": "Thing", name: "English Budgies" },
          { "@type": "Thing", name: "Lovebirds" },
          { "@type": "Thing", name: "Parrotlets" },
          { "@type": "Thing", name: "Cockatoos" },
          { "@type": "Thing", name: "Poicephalus" },
          { "@type": "Thing", name: "Captive-Bred Specialists" },
          { "@type": "Thing", name: "Captive-Bred Reptiles" },
          { "@type": "Thing", name: "Geckos" },
          { "@type": "Thing", name: "Chelonians" },
          { "@type": "Thing", name: "Domestic Breeders" },
          { "@type": "Thing", name: "Bearded Dragons" },
          { "@type": "Thing", name: "Citrus" },
          { "@type": "Thing", name: "Hypo" },
          { "@type": "Thing", name: "Leatherback" },
          { "@type": "Thing", name: "Leopard Geckos" },
          { "@type": "Thing", name: "African Fat-Tails" },
          { "@type": "Thing", name: "Crested Geckos" },
          { "@type": "Thing", name: "Gargoyle Geckos" },
          { "@type": "Thing", name: "Ball Pythons" },
          { "@type": "Thing", name: "Boas" },
          { "@type": "Thing", name: "Selected Morphs" },
          { "@type": "Thing", name: "Corn Snakes" },
          { "@type": "Thing", name: "King Snakes" },
          { "@type": "Thing", name: "Milk Snakes" },
          { "@type": "Thing", name: "Chameleons" },
          { "@type": "Thing", name: "Veiled" },
          { "@type": "Thing", name: "Panther" },
          { "@type": "Thing", name: "Tortoises" },
          { "@type": "Thing", name: "Russian" },
          { "@type": "Thing", name: "Greek" },
          { "@type": "Thing", name: "Hermann's" },
          { "@type": "Thing", name: "Live Fish" },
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
          { "@type": "DefinedTerm", name: "Store Location (601 S Grady Way Suite M" },
          { "@type": "DefinedTerm", name: "WA 98057)" },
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
        breadcrumb: {
          "@id": "https://www.sierrafishandpets.com/special-order-animals#breadcrumb",
        },
        mainEntity: {
          "@id": "https://www.sierrafishandpets.com/special-order-animals#service",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.sierrafishandpets.com/special-order-animals#breadcrumb",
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
            name: "Services",
            item: "https://www.sierrafishandpets.com/services",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Special Order Animals",
            item: "https://www.sierrafishandpets.com/special-order-animals",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://www.sierrafishandpets.com/special-order-animals#service",
        name: "Special Order Animals",
        description:
          "Custom pet sourcing and special ordering for rare live fish, exotic reptiles, and birds not available in standard retail inventory through certified ethical breeders and quarantine facilities.",
        serviceType: "Custom Pet Sourcing",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {children}
    </>
  );
}
