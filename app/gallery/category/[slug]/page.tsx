import { Suspense } from "react";
import { GalleryContent } from "@/components/gallery/GalleryContent";
import { buildInnerPageSchema } from "@/lib/pageSchema";

import type { Metadata } from "next";

const GALLERY_CATEGORY_META: Record<
  string,
  { title: string; description: string; keywords: string[] }
> = {
  store: {
    title: "Gallery Pet Store Seattle WA | Sierra Fish & Pets",
    description:
      "Sierra Fish and Pets features an extensive store gallery showing high-quality pet products, thriving aquatic habitats, and healthy exotic animals.",
    keywords: [
      "Pet Store Seattle WA",
      "Best Pet Store Seattle WA",
      "Bird shop Seattle WA",
      "pet food store Seattle WA",
      "pet food supplies Seattle WA",
    ],
  },
  "dog-cat": {
    title: "Dog and Cat Supplies Seattle WA | Sierra Fish & Pets",
    description:
      "Sierra Fish and Pets provides premium dog and cat food, durable toys, grooming essentials, and nutrition advice for Seattle pet parents..",
    keywords: [
      "Dog and Cat Supplies Seattle WA",
      "Best Cat Supplies Seattle WA",
      "Bird shop Seattle WA",
      "pet food store Seattle WA",
      "pet food supplies Seattle WA",
    ],
  },
  fish: {
    title: "Fish Aquarium Seattle WA | Sierra Fish & Pets",
    description:
      "Sierra Fish and Pets provides custom aquariums, healthy livestock, water testing, and premium fishkeeping supplies for Seattle area aquatic enthusiasts.",
    keywords: [
      "fish Aquarium Seattle WA",
      "Best fish Aquarium Seattle WA",
      "Bird shop Seattle WA",
      "pet food store Seattle WA",
      "pet food supplies Seattle WA",
    ],
  },
  reptile: {
    title: "Reptile Services Seattle WA | Sierra Fish & Pets",
    description:
      "Sierra Fish and Pets provides high-quality reptile habitats, nutritional feeders, specialized lighting, and expert guidance for Seattle exotic pet owners.",
    keywords: [
      "Reptile Services Seattle WA",
      "Best Reptile Services Seattle WA",
      "Bird shop Seattle WA",
      "pet food store Seattle WA",
      "pet food supplies Seattle WA",
    ],
  },
  bird: {
    title: "Bird Services Seattle WA | Sierra Fish & Pets",
    description:
      "Sierra Fish and Pets provides top-quality bird supplies, expert care guidance, cages, and professional wing trimming for Seattle area pet owners",
    keywords: [
      "Bird Services Seattle WA",
      "Best Bird Services Seattle WA",
      "Bird shop Seattle WA",
      "pet food store Seattle WA",
      "pet food supplies Seattle WA",
    ],
  },
  "small-pet": {
    title: "Small Pet Food Supplies Seattle WA | Sierra Fish & Pets",
    description:
      "Sierra Fish and Pets provides high-quality food, nutritious diets, and essential care supplies for small pets throughout the Seattle area.",
    keywords: [
      "Small Pet Food Supplies Seattle WA",
      "Best Small Pet Food Supplies Seattle WA",
      "Bird shop Seattle WA",
      "pet food store Seattle WA",
      "pet food supplies Seattle WA",
    ],
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const canonicalUrl = `https://www.sierrafishandpets.com/gallery/category/${slug}`;
  const config = GALLERY_CATEGORY_META[slug.toLowerCase()];

  if (config) {
    return {
      title: config.title,
      description: config.description,
      keywords: config.keywords,
      alternates: {
        canonical: canonicalUrl,
      },
      openGraph: {
        title: config.title,
        description: config.description,
        url: canonicalUrl,
        siteName: "Sierra Fish & Pets",
        images: ["https://www.sierrafishandpets.com/images/banner/shophero3.png"],
      },
      twitter: {
        card: "summary_large_image",
        title: config.title,
        description: config.description,
        images: ["https://www.sierrafishandpets.com/images/banner/shophero3.png"],
      },
    };
  }

  const formatted = slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, " ");
  const fallbackTitle = `${formatted} Gallery | Sierra Fish & Pets`.length <= 60
    ? `${formatted} Gallery | Sierra Fish & Pets`
    : `${formatted} Photos | Sierra Fish & Pets`;

  const fallbackDesc = `Browse ${formatted} photos, animal habitats, and pet supplies in Renton, WA at Sierra Fish & Pets.`;

  return {
    title: fallbackTitle,
    description: fallbackDesc,
    keywords: [`${slug} gallery`, `${slug} photos renton`, "sierra fish and pets gallery"],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fallbackTitle,
      description: fallbackDesc,
      url: canonicalUrl,
      siteName: "Sierra Fish & Pets",
      images: ["https://www.sierrafishandpets.com/images/banner/shophero3.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: fallbackTitle,
      description: fallbackDesc,
      images: ["https://www.sierrafishandpets.com/images/banner/shophero3.png"],
    },
  };
}

export default async function GalleryCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const formatted = slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, " ");
  const meta = GALLERY_CATEGORY_META[slug];
  const jsonLd = buildInnerPageSchema({
    url: `https://www.sierrafishandpets.com/gallery/category/${slug}`,
    name: meta?.title || `${formatted} Gallery | Sierra Fish & Pets`,
    description:
      meta?.description ||
      `Browse ${formatted} photos, animal habitats, and pet supplies in Renton, WA at Sierra Fish & Pets.`,
    pageType: ["WebPage", "CollectionPage"],
    breadcrumbs: [
      { name: "Home", item: "https://www.sierrafishandpets.com" },
      { name: "Gallery", item: "https://www.sierrafishandpets.com/gallery" },
      { name: formatted, item: `https://www.sierrafishandpets.com/gallery/category/${slug}` },
    ],
    abstract: `${formatted} photo gallery at Sierra Fish & Pets in Renton, WA showcasing in-store displays, healthy animals, and specialty pet supplies.`,
    keywords: meta?.keywords || [`${formatted} gallery`, "Sierra Fish & Pets gallery"],
    about: [
      {
        "@type": "Thing",
        name: `${formatted} Photo Gallery`,
        description:
          meta?.description ||
          `Visual showcase of ${formatted.toLowerCase()} habitats and products at Sierra Fish & Pets.`,
      },
    ],
    definedTerms: [
      `${formatted} Gallery`,
      "Store Display Showcase",
      "Animal Habitat Photography",
      "Renton Pet Store Visual Tour",
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense
        fallback={
          <div className="min-h-screen bg-slate-50 pt-24 text-center">
            Loading Gallery...
          </div>
        }
      >
        <GalleryContent initialCat={slug} />
      </Suspense>
    </>
  );
}
