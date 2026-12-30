import { Suspense } from "react";
import { redirect } from "next/navigation";
import BrandGrid from "@/components/brands/BrandGrid";
import BrandHero from "@/components/brands/BrandsHero";
import BrandCTA from "@/components/brands/BrandCTA";
import { connectDB } from "@/lib/mongodb";
import BrandModel from "@/models/Brand";
import { buildInnerPageSchema } from "@/lib/pageSchema";
import defaultBrands from "@/data/brands.json";
import AeoDirectAnswerSnippet from "@/components/common/AeoDirectAnswerSnippet";
import DynamicSemanticAccordion from "@/components/common/DynamicSemanticAccordion";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Premium Pet & Aquarium Brands | Sierra Fish & Pets WA",
  description:
    "Discover top-tier pet food, aquatic nutrition, and trusted care brands for dogs, cats, fish, and reptiles at Sierra Fish & Pets in Renton, WA.",
  keywords: [
    "pet food brands renton wa",
    "aquarium brands renton",
    "premium dog food brands",
    "cat nutrition brands",
    "trusted pet supplies brands",
    "sierra fish and pets brands",
  ],
  alternates: {
    canonical: "https://www.sierrafishandpets.com/brands",
  },
  openGraph: {
    title: "Premium Pet & Aquarium Brands | Sierra Fish & Pets WA",
    description:
      "Discover top-tier pet food, aquatic nutrition, and trusted care brands for dogs, cats, fish, and reptiles at Sierra Fish & Pets in Renton, WA.",
    url: "https://www.sierrafishandpets.com/brands",
    siteName: "Sierra Fish & Pets",
    images: [
      {
        url: "https://www.sierrafishandpets.com/images/banner/shophero3.png",
        width: 1200,
        height: 630,
        alt: "Brands We Trust - Sierra Fish & Pets",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Premium Pet & Aquarium Brands | Sierra Fish & Pets WA",
    description:
      "Discover top-tier pet food, aquatic nutrition, and trusted care brands for dogs, cats, fish, and reptiles at Sierra Fish & Pets in Renton, WA.",
    images: ["https://www.sierrafishandpets.com/images/banner/shophero3.png"],
  },
};

const CATEGORY_LABELS: Record<string, string> = {
  dog: "Dog",
  cat: "Cat",
  aquatic: "Aquatic",
  reptile: "Reptile",
  bird: "Bird",
  "small-animal": "Small Animal",
};

interface BrandsPageProps {
  searchParams: Promise<{ category?: string }>;
}

async function getBrands() {
  try {
    await connectDB();
    let brands = await BrandModel.find().sort({ name: 1 }).lean();
    if (brands.length === 0) {
      await BrandModel.insertMany(defaultBrands);
      brands = await BrandModel.find().sort({ name: 1 }).lean();
    }
    return JSON.parse(JSON.stringify(brands));
  } catch {
    return defaultBrands;
  }
}

export default async function BrandsPage({ searchParams }: BrandsPageProps) {
  const { category } = await searchParams;
  if (category && category !== "all") {
    redirect(`/brands/category/${category}`);
  }
  const activeCategory = category ?? "all";

  const brands = await getBrands();

  const breadcrumbs: { label: string; href?: string }[] = [
    { label: "Home", href: "/" },
  ];

  if (activeCategory === "all") {
    breadcrumbs.push({ label: "Brands" });
  } else {
    breadcrumbs.push({ label: "Brands", href: "/brands" });
    breadcrumbs.push({ label: CATEGORY_LABELS[activeCategory] ?? activeCategory });
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://www.sierrafishandpets.com/brands#webpage",
        url: "https://www.sierrafishandpets.com/brands",
        name: "Premium Pet & Aquarium Brands | Sierra Fish & Pets WA",
        description:
          "Discover top-tier pet food, aquatic nutrition, and trusted care brands for dogs, cats, fish, and reptiles at Sierra Fish & Pets in Renton, WA.",
        about: [
          {
            "@type": "Thing",
            name: "Premium Pet & Aquarium Brands",
            description:
              "Curated selection of trusted pet care and aquarium equipment brands available at Sierra Fish & Pets.",
          },
          {
            "@type": "DefinedTerm",
            name: "Pet Nutrition & Food",
            description:
              "High-quality nutrition and holistic pet food formulations for dogs, cats, and small animals.",
          },
          {
            "@type": "DefinedTerm",
            name: "Aquarium Filtration & Equipment",
            description:
              "Specialized aquatic equipment, water treatments, testing kits, and substrates for freshwater and saltwater setups.",
          },
          {
            "@type": "Thing",
            name: "Reptile & Bird Habitats",
            description:
              "Specialized pet habitats, cages, and care supplies for reptiles, birds, and exotic pets.",
          },
        ],
        abstract:
          "Explore the comprehensive catalog of over 45 trusted premium pet and aquarium brands at Sierra Fish & Pets in Renton, WA. Discover top-tier nutrition, advanced aquarium filtration, specialized substrates, and quality habitats for dogs, cats, aquatic life, reptiles, birds, and small animals all under one roof.",
        keywords: [
          "Premium Pet Brands",
          "Aquarium Brands",
          "Dog Food",
          "Cat Nutrition",
          "Aquatic Equipment",
          "Reptile Care",
          "Bird Cages",
          "Sierra Fish & Pets",
        ],
        mentions: [
          { "@type": "Organization", name: "Sierra Fish & Pets" },
          { "@type": "Organization", name: "A&E" },
          { "@type": "Organization", name: "API (Aquarium Pharm)" },
          { "@type": "Organization", name: "Acana" },
          { "@type": "Organization", name: "AquaTop" },
          { "@type": "Organization", name: "AquaWorx" },
          { "@type": "Organization", name: "Aqueon" },
          { "@type": "Organization", name: "AvoDerm" },
          { "@type": "Organization", name: "Blue Buffalo" },
          { "@type": "Organization", name: "Canine Caviar" },
          { "@type": "Organization", name: "CaribSea" },
          { "@type": "DefinedTerm", name: "Dog Brands" },
          { "@type": "DefinedTerm", name: "Cat Brands" },
          { "@type": "DefinedTerm", name: "Aquatic Brands" },
          { "@type": "DefinedTerm", name: "Reptile Brands" },
          { "@type": "DefinedTerm", name: "Bird Brands" },
          { "@type": "DefinedTerm", name: "Small Animal Brands" },
          { "@type": "DefinedTerm", name: "Bird Cages" },
          { "@type": "DefinedTerm", name: "Small Pet Habitats" },
          { "@type": "DefinedTerm", name: "Play Stands" },
          { "@type": "DefinedTerm", name: "Freshwater & Saltwater Master Test Kits" },
          { "@type": "DefinedTerm", name: "Stress Coat" },
          { "@type": "DefinedTerm", name: "Quick Start" },
          { "@type": "DefinedTerm", name: "Premium Pet Food" },
          { "@type": "DefinedTerm", name: "Animal Ingredients" },
          { "@type": "DefinedTerm", name: "Balanced Nutrition" },
          { "@type": "DefinedTerm", name: "Aquarium Filtration" },
          { "@type": "DefinedTerm", name: "Pumps" },
          { "@type": "DefinedTerm", name: "Lighting" },
          { "@type": "DefinedTerm", name: "Aquatic Equipment" },
          { "@type": "DefinedTerm", name: "Aquascaping LED Lighting" },
          { "@type": "DefinedTerm", name: "Tools" },
          { "@type": "DefinedTerm", name: "Nano Aquarium Equipment" },
          { "@type": "DefinedTerm", name: "Aquariums" },
          { "@type": "DefinedTerm", name: "Filters" },
          { "@type": "DefinedTerm", name: "Heaters" },
          { "@type": "DefinedTerm", name: "Water Treatments" },
          { "@type": "DefinedTerm", name: "Fish Food" },
          { "@type": "DefinedTerm", name: "Avocados" },
          { "@type": "DefinedTerm", name: "Healthy Skin And Coat" },
          { "@type": "DefinedTerm", name: "Natural Pet Food" },
          { "@type": "DefinedTerm", name: "Holistic Pet Food" },
          { "@type": "DefinedTerm", name: "Alkaline-Based Nutrition" },
          { "@type": "DefinedTerm", name: "Aragonite Substrates" },
          { "@type": "DefinedTerm", name: "Eco-Complete Planted Tank Substrate" },
          { "@type": "DefinedTerm", name: "Live Sand" },
          { "@type": "City", name: "Renton" },
          { "@type": "AdministrativeArea", name: "WA" },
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
          { "@type": "DefinedTerm", name: "Holiday Store Hours" },
          { "@type": "DefinedTerm", name: "Update location" },
          { "@type": "DefinedTerm", name: "Shop All" },
          { "@type": "DefinedTerm", name: "Browse All Categories" },
          { "@type": "DefinedTerm", name: "View All" },
          { "@type": "DefinedTerm", name: "Service Areas" },
          { "@type": "DefinedTerm", name: "Areas We Serve" },
          { "@type": "DefinedTerm", name: "All Brands" },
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
        breadcrumb: { "@id": "https://www.sierrafishandpets.com/brands#breadcrumb" },
        mainEntity: { "@id": "https://www.sierrafishandpets.com/#localbusiness" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.sierrafishandpets.com/brands#breadcrumb",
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
            name: "Brands",
            item: "https://www.sierrafishandpets.com/brands",
          },
        ],
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <BrandHero
        title="Brands We Trust"
        subtitle="Explore premium pet nutrition, aquatic supplies, and trusted pet care brands carefully selected by Sierra Fish & Pets."
        image="/images/banner/shophero3.png"
        breadcrumbs={breadcrumbs}
      />

      <AeoDirectAnswerSnippet pageKey="brands" />

      <Suspense
        fallback={
          <div className="flex justify-center items-center py-20 bg-white">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#005AA9]" />
          </div>
        }
      >
        <BrandGrid brands={brands} />
      </Suspense>

      <BrandCTA />
      <DynamicSemanticAccordion pageKey="brands" />
    </main>
  );
}