import type { Metadata } from "next";
import { redirect } from "next/navigation";
import ShopPageClient from "@/components/shop/ShopPageClient";
import { getCategoryMetadata } from "@/lib/categoryMetadata";
import { buildInnerPageSchema } from "@/lib/pageSchema";

interface ShopPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export async function generateMetadata({
  searchParams,
}: ShopPageProps): Promise<Metadata> {
  const sParams = await searchParams;
  const categoryRaw = sParams?.category;
  const category = Array.isArray(categoryRaw) ? categoryRaw[0] : categoryRaw;
  const meta = getCategoryMetadata(category);

  const hasFilterParams = Boolean(
    sParams?.search ||
      sParams?.brand ||
      sParams?.brands ||
      sParams?.minPrice ||
      sParams?.maxPrice ||
      sParams?.minRating ||
      sParams?.sort ||
      sParams?.stock
  );

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    ...(hasFilterParams
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
    alternates: {
      canonical: category
        ? `https://www.sierrafishandpets.com/shop/${category}`
        : "https://www.sierrafishandpets.com/shop",
    },
  };
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const sParams = await searchParams;
  const category = typeof sParams?.category === "string" ? sParams.category : undefined;
  const subcategory = typeof sParams?.subcategory === "string" ? sParams.subcategory : undefined;

  if (category && subcategory) {
    redirect(`/shop/${category}/${subcategory}`);
  } else if (category) {
    redirect(`/shop/${category}`);
  }

  const structuredData = buildInnerPageSchema({
    url: "https://www.sierrafishandpets.com/shop",
    pageType: "CollectionPage",
    name: "Shop Pet Supplies & Aquarium Gear | Sierra Fish & Pets",
    description:
      "Shop dog food, cat food, aquarium supplies, reptile terrariums, bird essentials, and small animal products at Sierra Fish & Pets in Renton, WA.",
    breadcrumbs: [
      { name: "Home", item: "https://www.sierrafishandpets.com" },
      { name: "Shop", item: "https://www.sierrafishandpets.com/shop" },
    ],
    abstract:
      "Online and in-store pet supply catalog for Sierra Fish & Pets in Renton, WA, featuring dog, cat, aquatic, reptile, bird, and small animal supplies.",
    keywords: [
      "online pet store renton wa",
      "aquarium supplies",
      "reptile terrariums",
      "dog and cat food renton",
    ],
    about: [
      {
        "@type": "Thing",
        name: "Pet Supplies & Aquarium Equipment",
        description:
          "Vetted pet nutrition, reptile enclosures, aquarium filtration, and daily pet essentials.",
      },
    ],
    definedTerms: [
      "Reptile Terrariums",
      "Aquarium Filtration & Lighting",
      "100% Taste Guarantee",
      "In-Store Pickup Renton",
      "Free Manufacturer Shipping",
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ShopPageClient />
    </>
  );
}
