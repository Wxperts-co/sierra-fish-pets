import type { Metadata } from "next";
import ArrivalsContainer from "@/components/arrivals/ArrivalsContainer";
import NewArrivalModel from "@/models/NewArrival";
import { connectDB } from "@/lib/mongodb";
import { buildInnerPageSchema } from "@/lib/pageSchema";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "New Pet & Live Fish Arrivals | Sierra Fish & Pets WA",
  description:
    "Check new weekly arrivals of freshwater & saltwater fish, exotic reptiles, birds, small pets, and quality supplies at Sierra Fish & Pets in Renton, WA.",
  keywords: [
    "new pet arrivals renton wa",
    "new aquarium fish arrivals",
    "new reptile arrivals renton",
    "freshwater fish stock renton",
    "saltwater fish renton",
    "sierra fish and pets new arrivals",
  ],
  alternates: {
    canonical: "https://www.sierrafishandpets.com/arrivals",
  },
  openGraph: {
    title: "New Pet & Live Fish Arrivals | Sierra Fish & Pets WA",
    description:
      "Check new weekly arrivals of freshwater & saltwater fish, exotic reptiles, birds, small pets, and quality supplies at Sierra Fish & Pets in Renton, WA.",
    url: "https://www.sierrafishandpets.com/arrivals",
    siteName: "Sierra Fish & Pets",
    images: [
      {
        url: "https://www.sierrafishandpets.com/images/banner/shophero3.png",
        width: 1200,
        height: 630,
        alt: "New Arrivals - Sierra Fish & Pets",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "New Pet & Live Fish Arrivals | Sierra Fish & Pets WA",
    description:
      "Check new weekly arrivals of freshwater & saltwater fish, exotic reptiles, birds, small pets, and quality supplies at Sierra Fish & Pets in Renton, WA.",
    images: ["https://www.sierrafishandpets.com/images/banner/shophero3.png"],
  },
};

export default async function ArrivalsPage() {
  await connectDB();

  const rawArrivals = await NewArrivalModel.find().sort({ createdAt: -1 }).lean();
  const arrivals = JSON.parse(JSON.stringify(rawArrivals));

  const structuredData = buildInnerPageSchema({
    url: "https://www.sierrafishandpets.com/arrivals",
    pageType: "CollectionPage",
    name: "New Pet & Live Fish Arrivals | Sierra Fish & Pets WA",
    description:
      "Check new weekly arrivals of freshwater & saltwater fish, exotic reptiles, birds, and small pets at Sierra Fish & Pets in Renton, WA.",
    breadcrumbs: [
      { name: "Home", item: "https://www.sierrafishandpets.com" },
      { name: "New Arrivals", item: "https://www.sierrafishandpets.com/arrivals" },
    ],
    abstract:
      "Weekly live fish, reptile, bird, and small animal arrivals stocked at Sierra Fish & Pets in Renton, WA, with live shipment tracking.",
    keywords: [
      "new aquarium fish arrivals",
      "freshwater fish stock renton",
      "saltwater fish arrivals",
      "exotic reptiles renton wa",
    ],
    about: [
      {
        "@type": "Service",
        name: "Weekly Livestock & Pet Arrivals",
        description:
          "Freshwater fish, marine livestock, reptiles, birds, and small pets arriving weekly in Renton, WA.",
      },
    ],
    definedTerms: [
      "Freshwater Arrivals",
      "Saltwater & Reef Livestock",
      "Reptile Arrivals",
      "Bird & Small Pet Arrivals",
      "Quarantine & Acclimation",
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ArrivalsContainer initialCategory="freshwater" initialArrivals={arrivals} />
    </>
  );
}