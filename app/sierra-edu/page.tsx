import { redirect } from "next/navigation";
import type { Metadata } from "next";

interface SierraEduPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export async function generateMetadata({
  searchParams,
}: SierraEduPageProps): Promise<Metadata> {
  const sParams = await searchParams;
  const slugRaw = sParams?.slug;
  const slug = Array.isArray(slugRaw) ? slugRaw[0] : slugRaw;

  return {
    alternates: {
      canonical: slug
        ? `https://www.sierrafishandpets.com/education/${slug}`
        : "https://www.sierrafishandpets.com/education",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function SierraEduRedirectPage({
  searchParams,
}: SierraEduPageProps) {
  const sParams = await searchParams;
  const slugRaw = sParams?.slug;
  const categoryRaw = sParams?.category;
  const slug = Array.isArray(slugRaw) ? slugRaw[0] : slugRaw;
  const category = Array.isArray(categoryRaw) ? categoryRaw[0] : categoryRaw;

  if (slug) {
    redirect(`/education/${slug}`);
  }
  if (category) {
    redirect(`/education?category=${encodeURIComponent(category)}`);
  }
  redirect("/education");
}
