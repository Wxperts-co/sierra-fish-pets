import React from "react";
import type { Metadata } from "next";
import CustomerStoriesClient from "@/components/customer-stories/CustomerStoriesClient";
import {
  CANONICAL_ORG_ID,
  CANONICAL_ORGANIZATION_ENTITY,
} from "@/lib/organizationSchema";
import { buildInnerPageSchema } from "@/lib/pageSchema";
import reviewsData from "@/data/reviews.json";

export const metadata: Metadata = {
  title: "Customer Stories & Reviews | Sierra Fish & Pets Renton",
  description:
    "Explore heartfelt customer stories, aquarium setups, and verified Google reviews from our Sierra Fish & Pets community in Renton, WA.",
  keywords: [
    "sierra fish and pets customer stories",
    "pet store reviews renton wa",
    "aquarium customer reviews seattle",
    "sierra pets testimonials",
    "fish keeping stories renton",
    "google reviews sierra fish and pets",
    "renton local pet store reviews",
    "planted tank setup stories",
    "small animal rabbit care renton",
    "saltwater coral reviews wa",
    "king county pet store testimonials",
  ],
  alternates: {
    canonical: "https://www.sierrafishandpets.com/customer-stories",
  },
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
  },
  openGraph: {
    title: "Customer Stories & Reviews | Sierra Fish & Pets Renton",
    description:
      "Explore heartfelt customer stories, aquarium setups, and verified Google reviews from our Sierra Fish & Pets community in Renton, WA.",
    url: "https://www.sierrafishandpets.com/customer-stories",
    siteName: "Sierra Fish & Pets",
    images: [
      {
        url: "https://www.sierrafishandpets.com/images/banner/shophero3.png",
        width: 1200,
        height: 630,
        alt: "Sierra Fish & Pets Customer Stories and Community Reviews",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Customer Stories & Reviews | Sierra Fish & Pets Renton",
    description:
      "Explore heartfelt customer stories, aquarium setups, and verified Google reviews from our Sierra Fish & Pets community in Renton, WA.",
    images: ["https://www.sierrafishandpets.com/images/banner/shophero3.png"],
  },
};

export default function CustomerStoriesPage() {
  const semanticKeynotes = [
    {
      title: "Beginner Aquarium Mentorship & Holiday Wishes",
      description:
        "Highlights how first-time fish owners receive step-by-step guidance on tank sizing, substrate, filtration, and species care, turning holiday surprise nervousness into thriving family aquariums.",
    },
    {
      title: "Comprehensive Multi-Store Regional Comparison",
      description:
        "Explores how dedicated hobbyists compared six independent and retail pet stores across the I-405 corridor in King County, discovering unmatched livestock health, cleanliness, and authentic passion at Sierra Fish & Pets.",
    },
    {
      title: "Overcoming Nitrogen Cycle & Water Chemistry Anxiety",
      description:
        "Details expert aquatic consultations that guide beginners through tank cycling, water parameters, live plant selection, and compatibility to establish thriving planted freshwater ecosystems.",
    },
    {
      title: "First-Time Small Animal & Rabbit Parenting Care",
      description:
        "Emphasizes specialized, patient staff guidance for new pet owners covering baby rabbit nutrition, safe habitat setups, and gentle handling practices.",
    },
    {
      title: "Integrated All-in-One Multi-Pet Sanctuary Supply",
      description:
        "Focuses on the convenience of a deeply stocked, organized store catering simultaneously to custom aquariums, exotic birds, and small mammals under one roof.",
    },
    {
      title: "Specialty Saltwater Corals, Rare Macroalgae & Exotic Livestock",
      description:
        "Showcases specialized livestock curation, from rare macroalgae varieties and coral frags to uncommon freshwater and marine fish not typically found in standard big-box stores.",
    },
    {
      title: "Authentic Community Trust & Verified Social Proof",
      description:
        "Demonstrates genuine 5-star Google review ratings and verified photographic evidence from real local pet parents in Renton, Washington.",
    },
  ];

  const nerEntities = [
    { type: "Organization", name: "Sierra Fish & Pets" },
    { type: "Organization", name: "Google" },
    { type: "Person", name: "Alyssa (Aquatics Specialist)" },
    { type: "Person", name: "Sarah Proctor (Customer)" },
    { type: "Person", name: "Derek Marks (Customer)" },
    { type: "Person", name: "Joe Tobin (Customer)" },
    { type: "Person", name: "Q Z (Customer)" },
    { type: "Person", name: "Nathan Drysdale (Customer)" },
    { type: "Person", name: "Schuyler Summers (Customer)" },
    { type: "Person", name: "Shawnee Knight (Customer)" },
    { type: "Place", name: "Renton, Washington" },
    { type: "Place", name: "King County, Washington" },
    { type: "Place", name: "I-405 Corridor" },
    { type: "Product", name: "Freshwater Aquariums & Livestock" },
    { type: "Product", name: "Saltwater Fish & Corals" },
    { type: "Product", name: "Rare Macroalgae" },
    { type: "Product", name: "Live Planted Tanks" },
    { type: "Product", name: "Small Mammal & Rabbit Care Supplies" },
    { type: "Product", name: "Bird Nutrition & Habitats" },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.sierrafishandpets.com/customer-stories#webpage",
        url: "https://www.sierrafishandpets.com/customer-stories",
        name: "Customer Stories & Reviews | Sierra Fish & Pets Renton",
        description:
          "Explore heartfelt customer stories, aquarium setups, and verified Google reviews from our Sierra Fish & Pets community in Renton, WA.",
        about: [
          {
            "@type": "Service",
            name: "Aquarium Mentorship and Guidance",
            description:
              "Patient, expert guidance provided by staff such as Alyssa to help first-time fish parents plan out tanks, select substrates, and manage water chemistry successfully.",
          },
          {
            "@type": "Service",
            name: "Small Animal Care and Handling Support",
            description:
              "Professional advice and step-by-step guidance for raising fragile baby rabbits and small mammals with healthy habitats and feeding schedules.",
          },
          {
            "@type": "DefinedTerm",
            name: "Aquarium Water Chemistry and Cycling",
            description:
              "Educational support covering nitrogen balance, tank cycling, substrate selection, and species compatibility for freshwater planted ecosystems.",
          },
          {
            "@type": "Service",
            name: "Specialized Pet Supply and Livestock Selection",
            description:
              "Curated selection of healthy livestock, uncommon fish varieties, live corals, rare macroalgae, and specialized equipment for aquariums, birds, and small mammals.",
          },
        ],
        abstract:
          "Sierra Fish & Pets showcases documented customer success stories and community experiences detailing how expert mentorship, specialized livestock selection, and dedicated pet care guidance elevate pet parenting. These real accounts highlight the measurable impact of customized pet care solutions on long-term animal health and customer engagement in Renton, Washington.",
        keywords: [
          "Customer Stories",
          "Reviews",
          "Sierra Fish & Pets",
          "Renton",
          "Aquarium Services",
          "Cory Catfish",
          "Water Chemistry",
          "Small Animal Care",
          "Pet Care Guidance",
        ],
        mentions: [
          {
            "@type": "Organization",
            name: "Sierra Fish & Pets",
            url: "https://www.sierrafishandpets.com",
          },
          { "@type": "Organization", name: "Petco" },
          { "@type": "Person", name: "Alyssa" },
          { "@type": "Person", name: "Joe Tobin" },
          { "@type": "Person", name: "Nathan Drysdale" },
          { "@type": "Person", name: "Schuyler Summers" },
          { "@type": "Person", name: "Shawnee Knight" },
          { "@type": "Thing", name: "Cory Catfish" },
          { "@type": "Thing", name: "shrimp" },
          { "@type": "Thing", name: "glass suckers" },
          { "@type": "Thing", name: "guppies" },
          { "@type": "Thing", name: "baby rabbit" },
          { "@type": "Thing", name: "live corals" },
          { "@type": "Thing", name: "macroalgae" },
          { "@type": "Thing", name: "freshwater fish" },
          { "@type": "Thing", name: "birds" },
          { "@type": "Thing", name: "small mammals" },
          { "@type": "DefinedTerm", name: "Water Chemistry" },
          { "@type": "DefinedTerm", name: "Cycling" },
          { "@type": "DefinedTerm", name: "nitrogen balance" },
          { "@type": "DefinedTerm", name: "substrate" },
          { "@type": "DefinedTerm", name: "species compatibility" },
          { "@type": "Service", name: "Aquarium Consulting & Design" },
          { "@type": "Service", name: "Aquarium Installation" },
          { "@type": "Service", name: "Aqua Jet Water Cleaning System" },
          { "@type": "Service", name: "Aquarium Water Testing" },
          { "@type": "Service", name: "Fish of the Month Club" },
          { "@type": "Service", name: "Pet Nails and Wing Trim" },
          { "@type": "Service", name: "Store Tour & Loyalty Program" },
          { "@type": "City", name: "Renton" },
          { "@type": "AdministrativeArea", name: "Washington" },
          { "@type": "AdministrativeArea", name: "King County" },
          { "@type": "DefinedTerm", name: "I-405" },
          { "@type": "City", name: "Kent" },
          { "@type": "City", name: "Tukwila" },
          { "@type": "Organization", name: "Google Maps" },
          { "@type": "DefinedTerm", name: "Customer Success Stories" },
          { "@type": "DefinedTerm", name: "Case Studies" },
          { "@type": "DefinedTerm", name: "Pet Mentorship" },
          { "@type": "DefinedTerm", name: "Habitat Setup" },
          { "@type": "DefinedTerm", name: "Livestock Selection" },
          { "@type": "DefinedTerm", name: "Aquarium Tank" },
          { "@type": "DefinedTerm", name: "Filtration System" },
          { "@type": "DefinedTerm", name: "Substrate and Sand Subdirectory Setup" },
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
        breadcrumb: { "@id": "https://www.sierrafishandpets.com/customer-stories#breadcrumb" },
        mainEntity: { "@id": "https://www.sierrafishandpets.com/#localbusiness" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.sierrafishandpets.com/customer-stories#breadcrumb",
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
            name: "Customer Stories",
            item: "https://www.sierrafishandpets.com/customer-stories",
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
      <CustomerStoriesClient />
    </>
  );
}

