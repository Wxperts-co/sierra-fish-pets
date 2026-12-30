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
            name: "Custom Aquarium Setups & Maintenance",
            description:
              "Professional aquarium consulting, design, installation, and specialized water chemistry advice backed by decades of aquarist experience.",
          },
          {
            "@type": "Service",
            name: "Pet Care & Husbandry Education",
            description:
              "Expert guidance and animal husbandry training for freshwater and saltwater fish, birds, reptiles, small mammals, dogs, and cats.",
          },
          {
            "@type": "Thing",
            name: "Family-Owned Pet Store Longevity",
            description:
              "Operating in Renton, Washington since 1972 as an independent community hub providing honest pet care recommendations and healthy tanks.",
          },
          {
            "@type": "Service",
            name: "Pet Supplies & Animal Diets",
            description:
              "Curated selection of highly-rated diets, raw foods, durable accessories, and medical-grade care kits heavily screened for animal safety.",
          },
        ],
        abstract:
          "Sierra Fish & Pets is a premier, family-owned pet store operating in Renton, Washington since 1972. Specializing in high-quality pet supplies, custom aquarium setups, and expert animal husbandry advice, the store serves as a trusted community hub built on longevity, healthy tanks, and knowledgeable staff.",
        keywords: [
          "Sierra Fish & Pets",
          "Renton pet store",
          "aquarium maintenance",
          "family-owned pet store",
          "pet supplies Renton WA",
          "aquarist advice",
          "custom aquarium setups",
          "pet care education",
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
          { "@type": "Thing", name: "water chemistry" },
          { "@type": "Thing", name: "saltwater reef tanks" },
          { "@type": "Thing", name: "goldfish" },
          { "@type": "Thing", name: "betta" },
          { "@type": "Thing", name: "Pet-First Philosophy" },
          { "@type": "Thing", name: "Premium Quality" },
          { "@type": "Thing", name: "Expert Care Team" },
          { "@type": "Thing", name: "Community Hub" },
          { "@type": "Thing", name: "hillstream sucker" },
          { "@type": "Thing", name: "fresh water fish" },
          { "@type": "Thing", name: "corals" },
          { "@type": "Thing", name: "macroalgae" },
          { "@type": "Thing", name: "guppies" },
          { "@type": "Thing", name: "Molly's" },
          { "@type": "Thing", name: "cichlids" },
          { "@type": "Thing", name: "ghost shirmos" },
          { "@type": "City", name: "Renton" },
          { "@type": "AdministrativeArea", name: "Washington" },
          { "@type": "AdministrativeArea", name: "WA" },
          { "@type": "Place", name: "Cedar River Trail" },
          { "@type": "Organization", name: "Instagram" },
          { "@type": "Organization", name: "Facebook" },
          { "@type": "Organization", name: "YouTube" },
          { "@type": "Organization", name: "Yelp" },
          { "@type": "DefinedTerm", name: "storefront" },
          { "@type": "DefinedTerm", name: "storefront aquariums" },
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
        breadcrumb: { "@id": "https://www.sierrafishandpets.com/about#breadcrumb" },
        mainEntity: { "@id": "https://www.sierrafishandpets.com/#localbusiness" },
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
