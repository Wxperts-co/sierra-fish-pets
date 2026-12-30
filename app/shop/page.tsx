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

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://www.sierrafishandpets.com/shop#webpage",
        url: "https://www.sierrafishandpets.com/shop",
        name: "Shop Pet Supplies | Sierra Fish & Pets",
        description:
          "Explore high-quality pet food, supplies, toys, and accessories for dogs, cats, birds, fish, reptiles, and small animals at Sierra Fish & Pets in Renton, WA.",
        about: [
          {
            "@type": "Service",
            name: "Pet Supplies and Equipment",
            description:
              "High-quality pet food, supplies, toys, and accessories for dogs, cats, birds, fish, reptiles, and small animals.",
          },
          {
            "@type": "Service",
            name: "Aquarium Equipment",
            description:
              "Comprehensive range of aquarium equipment, fish nutrition, and aquatic supplies.",
          },
          {
            "@type": "DefinedTerm",
            name: "Pet Retail Product Catalog",
            description:
              "Curated online product inventory and catalog for domestic and aquatic animal species.",
          },
        ],
        abstract:
          "The Sierra Fish & Pets shop page provides a comprehensive online catalog of high-quality pet supplies, aquarium equipment, nutrition, and accessories for dogs, cats, birds, fish, reptiles, and small animals. Customers can browse curated inventories designed to support the health and well-being of various aquatic and domestic species.",
        keywords: [
          "Shop Pet Supplies",
          "Sierra Fish & Pets",
          "Aquarium Equipment",
          "Pet Food",
          "Dog Supplies",
          "Cat Supplies",
          "Reptile Supplies",
        ],
        mentions: [
          {
            "@type": "Organization",
            name: "Sierra Fish & Pets",
            url: "https://www.sierrafishandpets.com",
          },
          { "@type": "Organization", name: "Instagram" },
          { "@type": "Organization", name: "Facebook" },
          { "@type": "Organization", name: "YouTube" },
          { "@type": "Organization", name: "Yelp" },
          { "@type": "Service", name: "Pet Supplies" },
          { "@type": "Thing", name: "Pet Food" },
          { "@type": "Service", name: "Aquarium Equipment" },
          { "@type": "Thing", name: "Toys" },
          { "@type": "Thing", name: "Accessories" },
          { "@type": "Service", name: "Aquarium Services" },
          { "@type": "Service", name: "Aquarium Consulting & Design" },
          { "@type": "Service", name: "Aquarium Installation" },
          { "@type": "Service", name: "Aqua Jet Water Cleaning System" },
          { "@type": "Service", name: "Aquarium Water Testing" },
          { "@type": "Service", name: "Fish of the Month Club" },
          { "@type": "Service", name: "Pet Nails and Wing Trim" },
          { "@type": "Service", name: "Store Tour & Loyalty Program" },
          { "@type": "Service", name: "Dog Adoption Events" },
          { "@type": "Service", name: "Special Order Animals" },
          { "@type": "Service", name: "Aquarium Setup" },
          { "@type": "Service", name: "Aqua Jet Cleaning System" },
          { "@type": "Service", name: "Pet Adoption Events" },
          { "@type": "Service", name: "In-Store Events" },
          { "@type": "DefinedTerm", name: "Dog Care Guides" },
          { "@type": "DefinedTerm", name: "Puppy Care Basics" },
          { "@type": "DefinedTerm", name: "Dog Nutrition Guide" },
          { "@type": "DefinedTerm", name: "Dog Training Essentials" },
          { "@type": "DefinedTerm", name: "Dog Vaccination Schedule" },
          { "@type": "DefinedTerm", name: "Cat Care Guides" },
          { "@type": "DefinedTerm", name: "Cat Care Litter Train Kitten" },
          { "@type": "DefinedTerm", name: "Aquarium Education Setting Up A FW Aquarium" },
          { "@type": "DefinedTerm", name: "Types Of FW Fish" },
          { "@type": "DefinedTerm", name: "FW Aquarium Checklist" },
          { "@type": "DefinedTerm", name: "FW Care Goldfish In A Fishbowl" },
          { "@type": "DefinedTerm", name: "Betta Fish Care" },
          { "@type": "DefinedTerm", name: "Aquarium Water Change" },
          { "@type": "DefinedTerm", name: "Live Plant Care" },
          { "@type": "DefinedTerm", name: "Axolotl Care" },
          { "@type": "DefinedTerm", name: "Reptile Care Purchasing Reptiles" },
          { "@type": "DefinedTerm", name: "Aquatic Turtle Care" },
          { "@type": "DefinedTerm", name: "Box Turtle Care" },
          { "@type": "DefinedTerm", name: "Bearded Dragon Care" },
          { "@type": "DefinedTerm", name: "Boa Care" },
          { "@type": "DefinedTerm", name: "Corn Snake Care" },
          { "@type": "DefinedTerm", name: "Emperor Scorpion Care" },
          { "@type": "DefinedTerm", name: "Bird Care Guides Basic Bird Care" },
          { "@type": "DefinedTerm", name: "Bird Foods To Avoid" },
          { "@type": "DefinedTerm", name: "Bird Training" },
          { "@type": "DefinedTerm", name: "Small Animal Care Chinchilla Care" },
          { "@type": "DefinedTerm", name: "Gerbil Care" },
          { "@type": "DefinedTerm", name: "Guinea Pig Care" },
          { "@type": "DefinedTerm", name: "Hamster Care" },
          { "@type": "DefinedTerm", name: "Rabbit Care" },
          { "@type": "DefinedTerm", name: "Rat Care" },
          { "@type": "City", name: "Renton" },
          { "@type": "City", name: "Kent" },
          { "@type": "City", name: "Tukwila" },
          { "@type": "City", name: "SeaTac" },
          { "@type": "City", name: "Covington" },
          { "@type": "City", name: "Newcastle" },
          { "@type": "City", name: "Bellevue" },
          { "@type": "City", name: "Seattle" },
          { "@type": "City", name: "Des Moines" },
          { "@type": "City", name: "Maple Valley" },
          { "@type": "AdministrativeArea", name: "WA" },
        ],
        isPartOf: { "@id": "https://www.sierrafishandpets.com/#website" },
        publisher: { "@id": "https://www.sierrafishandpets.com/#localbusiness" },
        creator: {
          "@type": "Organization",
          "@id": "https://wxperts.co",
          name: "Wxperts Inc.",
          url: "https://wxperts.co",
        },
        maintainer: {
          "@type": "Organization",
          "@id": "https://wxperts.co",
        },
        breadcrumb: { "@id": "https://www.sierrafishandpets.com/shop#breadcrumb" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.sierrafishandpets.com/shop#breadcrumb",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.sierrafishandpets.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Shop",
            item: "https://www.sierrafishandpets.com/shop",
          },
        ],
      },
    ],
  };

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
