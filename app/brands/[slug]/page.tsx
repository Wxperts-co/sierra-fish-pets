import { notFound } from "next/navigation";
import type { Metadata } from "next";
import BrandHero from "@/components/brands/BrandsHero";
import BrandDetail from "@/components/brands/BrandDetails";
import BrandCTA from "@/components/brands/BrandCTA";
import { connectDB } from "@/lib/mongodb";
import BrandModel from "@/models/Brand";
import defaultBrands from "@/data/brands.json";
import { buildInnerPageSchema } from "@/lib/pageSchema";

async function getAllBrands() {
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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const brands = await getAllBrands();
  const brand = brands.find((item: any) => item.slug === slug);

  if (!brand) {
    return { title: "Brand Not Found | Sierra Fish & Pets" };
  }

  const title = `${brand.name} Pet Supplies | Sierra Fish & Pets`.length <= 60
    ? `${brand.name} Pet Supplies | Sierra Fish & Pets`
    : `${brand.name} | Sierra Fish & Pets`;

  const description = brand.description && brand.description.length <= 155
    ? brand.description
    : `Shop authentic ${brand.name} pet nutrition and supplies in Renton, WA with fast delivery and expert advice at Sierra Fish & Pets.`;

  return {
    title,
    description,
    keywords: [
      brand.name,
      `${brand.name} pet supplies`,
      `${brand.name} renton wa`,
      "sierra fish and pets brands",
    ],
    alternates: {
      canonical: `https://www.sierrafishandpets.com/brands/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://www.sierrafishandpets.com/brands/${slug}`,
      siteName: "Sierra Fish & Pets",
      images: [
        brand.logo || "https://www.sierrafishandpets.com/images/banner/shophero3.png",
      ],
    },
  };
}

export default async function BrandPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brands = await getAllBrands();

  const brand = brands.find((item: any) => item.slug === slug);

  if (!brand) {
    notFound();
  }

  const relatedBrands = brands
    .filter(
      (item: any) =>
        item.slug !== slug &&
        item.categories.some((c: string) => brand.categories.includes(c))
    )
    .slice(0, 4);

  const jsonLd = buildInnerPageSchema({
    url: `https://www.sierrafishandpets.com/brands/${brand.slug}`,
    name: `${brand.name} Pet Supplies | Sierra Fish & Pets`,
    description:
      brand.description ||
      `Shop ${brand.name} ${brand.categories.join(" and ")} products at Sierra Fish & Pets in Renton, WA.`,
    pageType: "WebPage",
    breadcrumbs: [
      { name: "Home", item: "https://www.sierrafishandpets.com" },
      { name: "Brands", item: "https://www.sierrafishandpets.com/brands" },
      { name: brand.name, item: `https://www.sierrafishandpets.com/brands/${brand.slug}` },
    ],
    abstract:
      brand.description ||
      `${brand.name} is a trusted ${brand.categories.join(" and ")} brand carried at Sierra Fish & Pets in Renton, Washington.`,
    keywords: [
      brand.name,
      `${brand.name} Renton WA`,
      ...brand.categories.map((c: string) => `${c} supplies`),
      "Sierra Fish & Pets brands",
    ],
    about: [
      {
        "@type": "Brand",
        name: brand.name,
        description:
          brand.description ||
          `Authorized retailer for ${brand.name} pet supplies in Renton, WA.`,
      },
    ],
    definedTerms: [
      brand.name,
      ...brand.categories.map((c: string) => `${c} Nutrition & Care`),
      "Authorized Pet Brand Retailer",
      "100% Taste Guarantee",
    ],
    extraMentions: [{ "@type": "Brand", name: brand.name }],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BrandHero
        title={brand.name}
        subtitle={`Trusted ${brand.categories.join(" & ")} brand available at Sierra Fish & Pets`}
        image="/images/banner/shophero3.png"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Brands", href: "/brands" },
          { label: brand.name },
        ]}
      />

      <BrandDetail brand={brand} relatedBrands={relatedBrands} />

      <BrandCTA />
    </>
  );
}