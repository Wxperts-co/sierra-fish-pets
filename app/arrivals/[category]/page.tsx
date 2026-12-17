import type { Metadata } from "next";
import ArrivalsContainer from "@/components/arrivals/ArrivalsContainer";
import NewArrivalModel from "@/models/NewArrival";
import { connectDB } from "@/lib/mongodb";
import { CANONICAL_ORG_ID } from "@/lib/organizationSchema";
import { buildInnerPageSchema } from "@/lib/pageSchema";

export const dynamic = "force-dynamic";

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

const CATEGORY_META_CONFIG: Record<
  string,
  { title: string; description: string; keywords: string[] }
> = {
  fish: {
    title: "New Aquarium Fish Arrivals | Sierra Fish & Pets Renton",
    description:
      "Explore new weekly arrivals of freshwater and marine fish, live plants, corals, and aquatic invertebrates at Sierra Fish & Pets in Renton, WA.",
    keywords: [
      "new aquarium fish arrivals",
      "freshwater fish stock renton",
      "marine fish arrivals",
      "live aquarium plants renton",
    ],
  },
  freshwater: {
    title: "New Bird Services Kent, WA | Sierra Fish & Pets",
    description:
      "Sierra Fish and Pets provides expert new bird services, nutritional food, spacious cages, and gentle wing trimming for Kent area bird owners.",
    keywords: [
      "New Freshwater Services Kent, WA",
      "Freshwater Services Kent, WA",
      "Bird shop Kent, WA",
      "pet food store Kent WA",
      "pet food supplies Kent WA",
    ],
  },
  saltwater: {
    title: "Saltwater Services Kent, WA | Sierra Fish & Pets",
    description:
      "Sierra Fish and Pets provides expert saltwater maintenance, reef aquariums, high-grade marine salt, and healthy sea livestock for Kent area hobbyists.",
    keywords: [
      "Saltwater Services Kent, WA",
      "Best Saltwater Services Kent, WA",
      "Bird shop Kent, WA",
      "pet food store Kent WA",
      "pet food supplies Kent WA",
    ],
  },
  reptiles: {
    title: "New Reptile Services Kent, WA | Sierra Fish & Pets",
    description:
      "Sierra Fish and Pets provides expert new reptile services, habitat design, specialized lighting, and feeder insects for Kent area reptile enthusiasts.",
    keywords: [
      "New Reptile Services Kent, WA",
      "Best Reptile Services Kent, WA",
      "Bird shop Kent, WA",
      "pet food store Kent WA",
      "pet food supplies Kent WA",
    ],
  },
  "exotic-pets": {
    title: "New Exotic Pets & Reptiles | Sierra Fish & Pets Renton",
    description:
      "Discover new exotic reptiles, amphibians, and specialty pet arrivals with expert habitat care at Sierra Fish & Pets in Renton, WA.",
    keywords: [
      "exotic pets renton wa",
      "reptiles and amphibians",
      "specialty pets renton",
    ],
  },
  birds: {
    title: "New Bird Services Kent, WA | Sierra Fish & Pets",
    description:
      "Sierra Fish and Pets provides expert new bird services, healthy diets, spacious cages, and wing trimming for pet owners around Kent.",
    keywords: [
      "New Bird Services Kent, WA",
      "Bird Services Kent, WA",
      "Bird shop Kent, WA",
      "pet food store Kent WA",
      "pet food supplies Kent WA",
    ],
  },
  "small-animals": {
    title: "New Small Animal Services Kent, WA | Sierra Fish & Pets",
    description:
      "Sierra Fish and Pets provides expert small animal services, nutritious food, comfortable cages, and health care advice for Kent area pet owners..",
    keywords: [
      "New Small Animal Services Kent, WA",
      "Best Reptile Services Kent, WA",
      "Bird shop Kent, WA",
      "pet food store Kent WA",
      "pet food supplies Kent WA",
    ],
  },
  "small-pets": {
    title: "New Small Pet Arrivals | Sierra Fish & Pets Renton",
    description:
      "Explore newly arrived small companion pets, rabbits, guinea pigs, and nutrition essentials in Renton, WA at Sierra Fish & Pets.",
    keywords: [
      "small pets renton wa",
      "small animal arrivals",
      "pocket pets renton",
    ],
  },
  dogs: {
    title: "New Dog Supplies & Accessories | Sierra Fish & Pets",
    description:
      "Check out newly arrived premium dog food, treats, toys, and grooming gear in Renton, WA at Sierra Fish & Pets.",
    keywords: [
      "new dog supplies renton",
      "premium dog food arrivals",
      "dog toys and treats",
    ],
  },
  cats: {
    title: "New Cat Services Kent, WA | Sierra Fish & Pets",
    description:
      "Sierra Fish and Pets provides expert new cat services, premium feline nutrition, litter essentials,",
    keywords: [
      "New Cat Services Kent, WA",
      "Best Cat Services Kent, WA",
      "Bird shop Kent, WA",
      "pet food store Kent WA",
      "pet food supplies Kent WA",
    ],
  },
};

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const canonicalUrl = `https://www.sierrafishandpets.com/arrivals/${category}`;
  const config = CATEGORY_META_CONFIG[category.toLowerCase()];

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
    };
  }

  const formatted = category.charAt(0).toUpperCase() + category.slice(1).replace(/-/g, " ");
  const fallbackTitle = `New ${formatted} Arrivals | Sierra Fish & Pets`.length <= 60
    ? `New ${formatted} Arrivals | Sierra Fish & Pets`
    : `${formatted} Arrivals | Sierra Fish & Pets`;

  const fallbackDesc = `Explore new ${formatted} arrivals, pet care essentials, and livestock in Renton, WA at Sierra Fish & Pets.`;

  return {
    title: fallbackTitle,
    description: fallbackDesc,
    keywords: [`new ${category} arrivals`, `${category} renton wa`, "sierra fish and pets arrivals"],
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
  };
}

export default async function ArrivalsCategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;

  let arrivals: any[] = [];
  try {
    await connectDB();
    const rawArrivals = await NewArrivalModel.find().sort({ createdAt: -1 }).lean();
    arrivals = JSON.parse(JSON.stringify(rawArrivals));
  } catch (err) {
    console.warn("Could not fetch arrivals during render:", err);
  }

  const normalizedCat = category.toLowerCase();
  const categoryMatches = arrivals.filter((item) => {
    const itemCat = (item.category || "").toLowerCase();
    const itemSub = (item.subcategory || "").toLowerCase();
    if (normalizedCat === "freshwater") return itemCat.includes("freshwater") || itemSub.includes("freshwater") || itemCat === "fish";
    if (normalizedCat === "saltwater") return itemCat.includes("saltwater") || itemSub.includes("saltwater");
    if (normalizedCat === "reptiles" || normalizedCat === "reptile") return itemCat.includes("reptile");
    if (normalizedCat === "birds" || normalizedCat === "bird") return itemCat.includes("bird");
    if (normalizedCat === "small-pets" || normalizedCat === "small-animals") return itemCat.includes("small");
    return itemCat.includes(normalizedCat);
  });

  const listItems = (categoryMatches.length > 0 ? categoryMatches : arrivals).slice(0, 50);

  const formattedCategory = category
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  const pageMeta = CATEGORY_META_CONFIG[normalizedCat] || {
    title: `${formattedCategory} Arrivals | Sierra Fish & Pets`,
    description: `Explore weekly ${formattedCategory.toLowerCase()} livestock arrivals at Sierra Fish & Pets in Renton, WA.`,
    keywords: [`${formattedCategory} arrivals`, "Sierra Fish & Pets arrivals", "Renton WA"],
  };

  const itemListSchema = buildInnerPageSchema({
    url: `https://www.sierrafishandpets.com/arrivals/${category}`,
    name: pageMeta.title,
    description: pageMeta.description,
    pageType: ["WebPage", "CollectionPage"],
    breadcrumbs: [
      { name: "Home", item: "https://www.sierrafishandpets.com" },
      { name: "New Arrivals", item: "https://www.sierrafishandpets.com/arrivals" },
      { name: formattedCategory, item: `https://www.sierrafishandpets.com/arrivals/${category}` },
    ],
    abstract: `Date-stamped weekly ${formattedCategory.toLowerCase()} livestock and pet arrivals at Sierra Fish & Pets in Renton, Washington, including availability, scientific names, and in-store care guidance.`,
    keywords: pageMeta.keywords,
    about: [
      {
        "@type": "Thing",
        name: `Weekly ${formattedCategory} Arrivals`,
        description: pageMeta.description,
      },
    ],
    definedTerms: [
      `${formattedCategory} Arrivals`,
      "Weekly Livestock Shipments",
      "Quarantined Livestock",
      "In-Store Animal Availability",
      "Species Husbandry Guidance",
    ],
    extraGraphNodes: [
      {
        "@type": "ItemList",
        "@id": `https://www.sierrafishandpets.com/arrivals/${category}#itemlist`,
        name: `Weekly ${formattedCategory} Arrivals | Sierra Fish & Pets`,
        description: `Date-stamped weekly livestock and pet arrivals for ${formattedCategory.toLowerCase()} at Sierra Fish & Pets in Renton, WA.`,
        numberOfItems: listItems.length,
        itemListElement: listItems.map((pet: any, idx: number) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Product",
            name: pet.name,
            ...(pet.scientificName || pet.breed
              ? { alternateName: pet.scientificName || pet.breed }
              : {}),
            category: pet.category,
            description:
              pet.description || `${pet.name} available at Sierra Fish & Pets in Renton, WA.`,
            ...(pet.arrivalDate ? { releaseDate: pet.arrivalDate } : {}),
            offers: {
              "@type": "Offer",
              price: pet.discountPrice ?? pet.price ?? 0,
              priceCurrency: "USD",
              availability:
                pet.status === "available"
                  ? "https://schema.org/InStock"
                  : "https://schema.org/OutOfStock",
              seller: { "@id": CANONICAL_ORG_ID },
            },
          },
        })),
      },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <ArrivalsContainer initialCategory={category} initialArrivals={arrivals} />
    </>
  );
}

// Generate static params to enable static generation for all expected route categories
export async function generateStaticParams() {
  return [
    { category: "dogs" },
    { category: "cats" },
    { category: "birds" },
    { category: "fish" },
    { category: "small-pets" },
    { category: "exotic-pets" },
    { category: "reptiles" },
    { category: "small-animals" },
    { category: "freshwater" },
    { category: "saltwater" },
  ];
}
