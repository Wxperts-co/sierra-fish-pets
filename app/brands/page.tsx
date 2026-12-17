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

  const structuredData = buildInnerPageSchema({
    url: "https://www.sierrafishandpets.com/brands",
    pageType: "CollectionPage",
    name: "Brands We Carry | Sierra Fish & Pets Renton, WA",
    description:
      "Explore trusted pet food, aquarium equipment, reptile, and bird nutrition brands carried at Sierra Fish & Pets in Renton, WA.",
    breadcrumbs: [
      { name: "Home", item: "https://www.sierrafishandpets.com" },
      { name: "Brands", item: "https://www.sierrafishandpets.com/brands" },
    ],
    abstract:
      "Curated directory of premium dog, cat, aquatic, reptile, bird, and small animal brands available at Sierra Fish & Pets in Renton, WA.",
    keywords: [
      "pet food brands renton wa",
      "aquarium brands",
      "reptile brands",
      "astro frequent buyer brands",
    ],
    about: [
      {
        "@type": "Thing",
        name: "Curated Pet & Aquarium Brands",
        description:
          "Vetted pet nutrition, aquatic filtration, lighting, and habitat brands backed by our Pet-First Philosophy.",
      },
    ],
    definedTerms: [
      "Pet-First Brand Screening",
      "Astro Frequent Buyer Brands",
      "100% Taste Guarantee",
      "Aquarium Hardware & Filtration",
    ],
  });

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