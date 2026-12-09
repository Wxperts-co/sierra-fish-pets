import type { Metadata } from "next";
import { redirect } from "next/navigation";
import ShopPageClient from "@/components/shop/ShopPageClient";
import { getCategoryMetadata } from "@/lib/categoryMetadata";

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

  return <ShopPageClient />;
}
