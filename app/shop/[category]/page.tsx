import type { Metadata } from "next";
import ShopPageClient from "@/components/shop/ShopPageClient";
import { getCategoryMetadata } from "@/lib/categoryMetadata";
import { buildInnerPageSchema } from "@/lib/pageSchema";

interface ShopCategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateMetadata({
  params,
}: ShopCategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const meta = getCategoryMetadata(category);

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    alternates: {
      canonical: `https://www.sierrafishandpets.com/shop/${category}`,
    },
  };
}

export default async function ShopCategoryPage({
  params,
}: ShopCategoryPageProps) {
  const { category } = await params;
  const meta = getCategoryMetadata(category);
  const formatted = category
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  const jsonLd = buildInnerPageSchema({
    url: `https://www.sierrafishandpets.com/shop/${category}`,
    name: meta.title,
    description: meta.description,
    pageType: ["WebPage", "CollectionPage"],
    breadcrumbs: [
      { name: "Home", item: "https://www.sierrafishandpets.com" },
      { name: "Shop", item: "https://www.sierrafishandpets.com/shop" },
      { name: formatted, item: `https://www.sierrafishandpets.com/shop/${category}` },
    ],
    abstract: meta.description,
    keywords: Array.isArray(meta.keywords)
      ? meta.keywords
      : meta.keywords.split(",").map((k) => k.trim()),
    about: [
      {
        "@type": "Thing",
        name: `${formatted} Pet Supplies`,
        description: meta.description,
      },
    ],
    definedTerms: [
      `${formatted} Supplies`,
      "Pet Nutrition & Gear",
      "In-Store Pickup",
      "100% Taste Guarantee",
      "Renton Pet Shop",
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ShopPageClient initialCategory={category} />
    </>
  );
}
