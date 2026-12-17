import type { Metadata } from "next";
import ShopPageClient from "@/components/shop/ShopPageClient";
import { getCategoryMetadata } from "@/lib/categoryMetadata";
import { buildInnerPageSchema } from "@/lib/pageSchema";

interface ShopSubcategoryPageProps {
  params: Promise<{ category: string; subcategory: string }>;
}

export async function generateMetadata({
  params,
}: ShopSubcategoryPageProps): Promise<Metadata> {
  const { category, subcategory } = await params;
  const meta = getCategoryMetadata(category);

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    alternates: {
      canonical: `https://www.sierrafishandpets.com/shop/${category}/${subcategory}`,
    },
  };
}

export default async function ShopSubcategoryPage({
  params,
}: ShopSubcategoryPageProps) {
  const { category, subcategory } = await params;
  const meta = getCategoryMetadata(category);
  const formattedCat = category
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  const formattedSub = subcategory
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  const jsonLd = buildInnerPageSchema({
    url: `https://www.sierrafishandpets.com/shop/${category}/${subcategory}`,
    name: `${formattedSub} - ${formattedCat} | Sierra Fish & Pets`,
    description: meta.description,
    pageType: ["WebPage", "CollectionPage"],
    breadcrumbs: [
      { name: "Home", item: "https://www.sierrafishandpets.com" },
      { name: "Shop", item: "https://www.sierrafishandpets.com/shop" },
      { name: formattedCat, item: `https://www.sierrafishandpets.com/shop/${category}` },
      {
        name: formattedSub,
        item: `https://www.sierrafishandpets.com/shop/${category}/${subcategory}`,
      },
    ],
    abstract: `Shop ${formattedSub.toLowerCase()} in our ${formattedCat.toLowerCase()} collection at Sierra Fish & Pets in Renton, WA.`,
    keywords: [
      formattedSub,
      formattedCat,
      ...(Array.isArray(meta.keywords)
        ? meta.keywords
        : meta.keywords.split(",").map((k) => k.trim())),
    ],
    about: [
      {
        "@type": "Thing",
        name: `${formattedCat} - ${formattedSub}`,
        description: meta.description,
      },
    ],
    definedTerms: [
      formattedSub,
      `${formattedCat} Supplies`,
      "Specialty Pet Essentials",
      "In-Store Pickup",
      "100% Taste Guarantee",
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ShopPageClient
        initialCategory={category}
        initialSubcategory={subcategory}
      />
    </>
  );
}
