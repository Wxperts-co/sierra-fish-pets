import React from "react";
import type { Metadata } from "next";
import AboutPageClient from "@/components/about/AboutPageClient";
import {
  CANONICAL_ORG_ID,
  CANONICAL_WEBSITE_ID,
  WXPERTS_CREATOR,
  WXPERTS_MAINTAINER,
} from "@/lib/organizationSchema";

export const metadata: Metadata = {
  title: "About Sierra Fish & Pets | Renton Pet Store Since 1972",
  description:
    "Since 1972, trusted Sierra Fish and Pets in Renton, WA provides quality aquariums, reptiles, pet supplies, and expert aquarium maintenance services.",
  keywords: [
    "about sierra fish and pets",
    "family owned pet store renton wa",
    "renton pet store since 1972",
    "local aquarium store renton",
    "expert pet care team wa",
    "aquarium maintenance specialist renton",
    "tropical fish and reptiles renton",
    "pet first philosophy renton",
  ],
  alternates: {
    canonical: "https://www.sierrafishandpets.com/about",
  },
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
  },
  openGraph: {
    title: "About Sierra Fish & Pets | Renton Pet Store Since 1972",
    description:
      "Serving Renton, WA since 1972 with healthy fish, reptiles, premium pet nutrition, and custom aquarium services.",
    url: "https://www.sierrafishandpets.com/about",
    siteName: "Sierra Fish & Pets",
    images: [
      {
        url: "https://www.sierrafishandpets.com/images/banner/about2.png",
        width: 1200,
        height: 630,
        alt: "About Sierra Fish & Pets - Renton, WA",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Sierra Fish & Pets | Renton Pet Store Since 1972",
    description:
      "Since 1972, Sierra Fish and Pets has served Renton, WA with expert aquarium services, healthy pets, and high-quality pet supplies.",
    images: ["https://www.sierrafishandpets.com/images/banner/about2.png"],
  },
};

export default function AboutPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": "https://www.sierrafishandpets.com/about#webpage",
        url: "https://www.sierrafishandpets.com/about",
        name: "About Sierra Fish & Pets | Renton Pet Store Since 1972",
        description:
          "Since 1972, trusted Sierra Fish and Pets in Renton, WA provides quality aquariums, reptiles, pet supplies, and expert aquarium maintenance services.",
        about: [
          {
            "@type": "Service",
            name: "Family-Owned Pet Store & Animal Husbandry",
            description:
              "Family-owned and operated local pet store in Renton, Washington delivering expert animal care advice, pet supplies, and specialized aquatic and reptile guidance since 1972.",
          },
          {
            "@type": "Service",
            name: "Aquarium Setups & Maintenance Guidance",
            description:
              "Decades of professional expertise in custom aquarium setups, water chemistry, saltwater reef tanks, and freshwater fish keeping.",
          },
          {
            "@type": "DefinedTerm",
            name: "Pet-First Philosophy",
            description:
              "Core operating principle screening every brand, ingredient, and toy to ensure complete animal safety and health over easy sales.",
          },
          {
            "@type": "Thing",
            name: "Renton Community Hub & Adoption Events",
            description:
              "Long-standing local community institution collaborating with animal shelters for regular adoption weekends and serving generations of local families.",
          },
        ],
        abstract:
          "Sierra Fish & Pets is a premier, family-owned pet store in Renton, Washington, operating continuously since 1972. The store specializes in high-quality pet supplies, custom aquarium setups, and expert animal husbandry advice backed by a dedicated team of experienced aquarists and pet professionals. Rooted deeply in the Renton community, the business champions a strict pet-first philosophy and multi-generational customer trust.",
        keywords: [
          "About Sierra Fish & Pets",
          "Family-Owned Pet Store",
          "Renton Pet Store",
          "Pet Care Since 1972",
          "Aquarium Setups",
          "Animal Husbandry",
          "Pet-First Philosophy",
          "Renton Washington",
        ],
        mentions: [
          { "@type": "Organization", name: "Sierra Fish & Pets" },
          { "@type": "Person", name: "Everest C" },
          { "@type": "Person", name: "Schuyler Summers" },
          { "@type": "Person", name: "Michael Savage" },
          { "@type": "Person", name: "Nathan Drysdale" },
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
          { "@type": "DefinedTerm", name: "Pet-First Philosophy" },
          { "@type": "DefinedTerm", name: "Premium Quality" },
          { "@type": "DefinedTerm", name: "Expert Care Team" },
          { "@type": "DefinedTerm", name: "Community Hub" },
          { "@type": "Thing", name: "water chemistry" },
          { "@type": "Thing", name: "saltwater reef tanks" },
          { "@type": "Thing", name: "goldfish" },
          { "@type": "Thing", name: "hillstream sucker" },
          { "@type": "Thing", name: "heater" },
          { "@type": "Thing", name: "fresh water fish" },
          { "@type": "Thing", name: "corals" },
          { "@type": "Thing", name: "macroalgae" },
          { "@type": "Thing", name: "guppies" },
          { "@type": "Thing", name: "Molly's" },
          { "@type": "Thing", name: "cichlids" },
          { "@type": "Thing", name: "African cichlids" },
          { "@type": "Thing", name: "South American cichlids" },
          { "@type": "City", name: "Renton" },
          { "@type": "AdministrativeArea", name: "Washington" },
          { "@type": "AdministrativeArea", name: "WA" },
          { "@type": "Place", name: "Cedar River Trail" },
          { "@type": "Organization", name: "Instagram" },
          { "@type": "Organization", name: "Facebook" },
          { "@type": "Organization", name: "YouTube" },
          { "@type": "Organization", name: "Yelp" },
          { "@type": "DefinedTerm", name: "storefront" },
          { "@type": "DefinedTerm", name: "front desk" },
          { "@type": "DefinedTerm", name: "shelving" },
        ],
        isPartOf: { "@id": CANONICAL_WEBSITE_ID },
        publisher: { "@id": CANONICAL_ORG_ID },
        creator: WXPERTS_CREATOR,
        maintainer: WXPERTS_MAINTAINER,
        breadcrumb: { "@id": "https://www.sierrafishandpets.com/about#breadcrumb" },
        mainEntity: { "@id": CANONICAL_ORG_ID },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.sierrafishandpets.com/about#breadcrumb",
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
            name: "About Us",
            item: "https://www.sierrafishandpets.com/about",
          },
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
      <AboutPageClient />
    </>
  );
}
