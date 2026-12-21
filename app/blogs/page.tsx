import type { Metadata } from "next";
import BlogsContainer from "@/components/blogs/BlogsContainer";
import { getPublishedBlogs } from "@/lib/getBlogs";
import { buildInnerPageSchema } from "@/lib/pageSchema";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pet & Aquarium Care Blog | Sierra Fish & Pets",
  description:
    "Expert pet care guides, aquarium tips, fish keeping advice, and reptile nutrition articles from Pacific Northwest specialists at Sierra Fish & Pets.",
  keywords: [
    "pet care blog renton wa",
    "aquarium care tips",
    "fish keeping guide",
    "reptile care articles",
    "dog cat pet advice",
    "sierra fish and pets blog",
  ],
  alternates: {
    canonical: "https://www.sierrafishandpets.com/blogs",
  },
  openGraph: {
    title: "Pet & Aquarium Care Blog | Sierra Fish & Pets",
    description:
      "Expert pet care guides, aquarium tips, fish keeping advice, and reptile nutrition articles from Pacific Northwest specialists at Sierra Fish & Pets.",
    url: "https://www.sierrafishandpets.com/blogs",
    siteName: "Sierra Fish & Pets",
    images: [
      {
        url: "https://www.sierrafishandpets.com/images/banner/shophero3.png",
        width: 1200,
        height: 630,
        alt: "Pet & Aquarium Care Blog - Sierra Fish & Pets",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pet & Aquarium Care Blog | Sierra Fish & Pets",
    description:
      "Expert pet care guides, aquarium tips, fish keeping advice, and reptile nutrition articles from Pacific Northwest specialists at Sierra Fish & Pets.",
    images: ["https://www.sierrafishandpets.com/images/banner/shophero3.png"],
  },
};

export default async function BlogsPage() {
  const posts = await getPublishedBlogs();
  const structuredData = buildInnerPageSchema({
    url: "https://www.sierrafishandpets.com/blogs",
    pageType: "Blog",
    name: "Pet & Aquarium Care Blog | Sierra Fish & Pets",
    description:
      "Expert pet care guides, aquarium tips, fish keeping advice, and reptile nutrition articles from Pacific Northwest specialists at Sierra Fish & Pets.",
    breadcrumbs: [
      { name: "Home", item: "https://www.sierrafishandpets.com" },
      { name: "Blog", item: "https://www.sierrafishandpets.com/blogs" },
    ],
    abstract:
      "Educational pet care and aquarium husbandry articles covering freshwater and saltwater tanks, dog & cat nutrition, reptiles, birds, and small animals.",
    keywords: [
      "pet care blog renton wa",
      "aquarium care tips",
      "fish keeping guide",
      "reptile care articles",
    ],
    about: [
      {
        "@type": "Thing",
        name: "Aquarium & Pet Care Education",
        description:
          "Practical articles on aquarium cycling, filtration, pet nutrition, and exotic habitat care.",
      },
    ],
    definedTerms: [
      "Aquarium Cycling",
      "Biological Filtration",
      "Species-Appropriate Nutrition",
      "Reptile Habitat Lighting",
      "Avian & Small Animal Care",
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <BlogsContainer posts={posts} />
    </>
  );
}

