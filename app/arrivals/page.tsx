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

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://www.sierrafishandpets.com/arrivals#webpage",
        url: "https://www.sierrafishandpets.com/arrivals",
        name: "New Pet & Live Fish Arrivals | Sierra Fish & Pets WA",
        description:
          "Check new weekly arrivals of freshwater & saltwater fish, exotic reptiles, birds, small pets, and quality supplies at Sierra Fish & Pets in Renton, WA.",
        about: [
          {
            "@type": "Service",
            name: "Freshwater Fish & Aquatic Plants Livestock",
            description:
              "Frequently updated selection of exotic freshwater livestock including Polypterus, Kuhli Loaches, guppies, tetras, and live aquatic plants for aquarium hobbyists.",
          },
          {
            "@type": "Service",
            name: "Live Pet Shipment Tracker",
            description:
              "Real-time tank arrivals, high-resolution photos, and weekly shipment tracking updated directly from the Renton, WA store.",
          },
          {
            "@type": "Thing",
            name: "Holiday Store Hours & Announcements",
            description:
              "Schedule updates for holiday closures and special store hours including December 24, December 25, December 31, and January 1.",
          },
          {
            "@type": "DefinedTerm",
            name: "Freshwater Fish Arrival Feed",
            description:
              "Date-stamped in-store availability database tracking species, scientific names, categories, arrival dates, and pricing for local aquarists.",
          },
        ],
        abstract:
          "The New Pet & Live Fish Arrivals page provides local hobbyists with real-time tracking of weekly freshwater fish and aquatic plant shipments at Sierra Fish & Pets. Featuring an up-to-date livestock inventory with species details, pricing, and availability status, the page connects users directly to fresh arrivals in Renton, Washington. Additionally, visitors can review holiday store hours and explore comprehensive pet care resources across multiple categories.",
        keywords: [
          "Freshwater Fish",
          "Saltwater Fish",
          "Reptiles",
          "Birds",
          "Small Pets",
          "Aquatic Plants",
          "Live Pet Tracker",
          "Arrivals",
          "Polypterus",
          "Kuhli Loach",
          "Guppy",
          "Tetra",
          "Renton",
          "WA",
        ],
        mentions: [
          { "@type": "Organization", name: "Sierra Fish & Pets" },
          { "@type": "Thing", name: "Lindernia Variegated" },
          { "@type": "Thing", name: "Hygro angustifolia" },
          { "@type": "Thing", name: "Green Frill" },
          { "@type": "Thing", name: "Polypterus teugelsi" },
          { "@type": "Thing", name: "Polypterus senegalus" },
          { "@type": "Thing", name: "P. senegalus - Albino" },
          { "@type": "Thing", name: "Kuhli Loach" },
          { "@type": "Thing", name: "Danio- Giant" },
          { "@type": "Thing", name: "Harlequin Rasbora" },
          { "@type": "Thing", name: "Brilliant Rasbora" },
          { "@type": "Thing", name: "Cherry Barb - Veil Tail" },
          { "@type": "Thing", name: "Cherry Barb - male" },
          { "@type": "Thing", name: "Rummynose Tetra" },
          { "@type": "Thing", name: "Lemon Tetra" },
          { "@type": "Thing", name: "longo Tetra" },
          { "@type": "Thing", name: "Candy Cane Tetra" },
          { "@type": "Thing", name: "VEndler- Tiger" },
          { "@type": "Thing", name: "Rurple Mosaic Guppy male" },
          { "@type": "Thing", name: "Neon Metallic Blue Guppy- male" },
          { "@type": "Thing", name: "Moscow Green Guppy- male" },
          { "@type": "Thing", name: "Half Black Leopard Guppy - Male" },
          { "@type": "Thing", name: "Dumbo Ear Guppy - male" },
          { "@type": "Thing", name: "lue Cobra Guppy- male" },
          { "@type": "Thing", name: "Blue Variegated Guppy- male" },
          { "@type": "Thing", name: "Assorted Guppy - female" },
          { "@type": "Thing", name: "Red Rili shrimp" },
          { "@type": "Thing", name: "Blue Rili Shrimp" },
          { "@type": "Thing", name: "Dragon Flame" },
          { "@type": "Thing", name: "Creeping Charlie" },
          { "@type": "Service", name: "Aquarium Services" },
          { "@type": "Service", name: "Aquarium Consulting & Design" },
          { "@type": "Service", name: "Aquarium Philosophy" },
          { "@type": "Service", name: "Aquarium Installation" },
          { "@type": "Service", name: "Aqua Jet Water Cleaning System" },
          { "@type": "Service", name: "Aquarium Water Testing" },
          { "@type": "Service", name: "Fish of the Month Club" },
          { "@type": "Service", name: "Pet Nails and Wing Trim" },
          { "@type": "Service", name: "Store Tour & Loyalty Program" },
          { "@type": "Service", name: "Dog Adoption Events" },
          { "@type": "Service", name: "Special Order Animals" },
          { "@type": "Service", name: "Aquarium Setup" },
          { "@type": "Service", name: "Freshwater Fish" },
          { "@type": "DefinedTerm", name: "Saltwater Fish" },
          { "@type": "DefinedTerm", name: "Reptiles" },
          { "@type": "DefinedTerm", name: "Birds" },
          { "@type": "DefinedTerm", name: "Small Pets" },
          { "@type": "DefinedTerm", name: "Arrivals" },
          { "@type": "DefinedTerm", name: "Dog Care Guides" },
          { "@type": "DefinedTerm", name: "Puppy Care Basics" },
          { "@type": "DefinedTerm", name: "Dog Nutrition Guide" },
          { "@type": "DefinedTerm", name: "Dog Training Essentials" },
          { "@type": "DefinedTerm", name: "Dog Vaccination Schedule" },
          { "@type": "DefinedTerm", name: "Cat Care Guides" },
          { "@type": "DefinedTerm", name: "Cat Care Litter Train Kitten" },
          { "@type": "DefinedTerm", name: "Aquarium Education" },
          { "@type": "DefinedTerm", name: "Setting Up A FW Aquarium" },
          { "@type": "DefinedTerm", name: "Types Of FW Fish" },
          { "@type": "DefinedTerm", name: "FW Aquarium Checklist" },
          { "@type": "DefinedTerm", name: "FW Care" },
          { "@type": "DefinedTerm", name: "Goldfish In A Fishbowl" },
          { "@type": "DefinedTerm", name: "Betta Fish Care" },
          { "@type": "DefinedTerm", name: "Aquarium Water Change" },
          { "@type": "DefinedTerm", name: "Live Plant Care" },
          { "@type": "DefinedTerm", name: "Axolotl Care" },
          { "@type": "DefinedTerm", name: "Reptile Care" },
          { "@type": "DefinedTerm", name: "Purchasing Reptiles" },
          { "@type": "DefinedTerm", name: "Aquatic Turtle Care" },
          { "@type": "DefinedTerm", name: "Box Turtle Care" },
          { "@type": "DefinedTerm", name: "Bearded Dragon Care" },
          { "@type": "DefinedTerm", name: "Boa Care" },
          { "@type": "DefinedTerm", name: "Corn Snake Care" },
          { "@type": "DefinedTerm", name: "Emperor Scorpion Care" },
          { "@type": "DefinedTerm", name: "Bird Care Guides" },
          { "@type": "DefinedTerm", name: "Basic Bird Care" },
          { "@type": "DefinedTerm", name: "Bird Foods To Avoid" },
          { "@type": "DefinedTerm", name: "Bird Training" },
          { "@type": "DefinedTerm", name: "Small Animal Care" },
          { "@type": "DefinedTerm", name: "Chinchilla Care" },
          { "@type": "DefinedTerm", name: "Gerbil Care" },
          { "@type": "DefinedTerm", name: "Guinea Pig Care" },
          { "@type": "DefinedTerm", name: "Hamster Care" },
          { "@type": "DefinedTerm", name: "Rabbit Care" },
          { "@type": "DefinedTerm", name: "Rat Care" },
          { "@type": "DefinedTerm", name: "Gift cards" },
          { "@type": "DefinedTerm", name: "Coupons" },
          { "@type": "DefinedTerm", name: "Flyers" },
          { "@type": "DefinedTerm", name: "Customer Stories" },
          { "@type": "DefinedTerm", name: "FAQ's" },
          { "@type": "DefinedTerm", name: "Live Pet Tracker" },
          { "@type": "DefinedTerm", name: "Track Order" },
          { "@type": "DefinedTerm", name: "Returns & Refunds" },
          { "@type": "DefinedTerm", name: "Shipping Info" },
          { "@type": "DefinedTerm", name: "Pet Store Locator" },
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
          { "@type": "DefinedTerm", name: "Freshwater Fish Arrival Feed" },
          { "@type": "DefinedTerm", name: "Database" },
          { "@type": "DefinedTerm", name: "Shipment Tracker" },
          { "@type": "DefinedTerm", name: "Rewards" },
          { "@type": "DefinedTerm", name: "In-store livestock database" },
          { "@type": "DefinedTerm", name: "Live pet tracker system" },
          { "@type": "DefinedTerm", name: "Holiday Store Hours announcement system" },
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
        breadcrumb: { "@id": "https://www.sierrafishandpets.com/arrivals#breadcrumb" },
        mainEntity: { "@id": "https://www.sierrafishandpets.com/arrivals#collection" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.sierrafishandpets.com/arrivals#breadcrumb",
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
            name: "Arrivals",
            item: "https://www.sierrafishandpets.com/arrivals",
          },
        ],
      },
      {
        "@type": "OfferCatalog",
        "@id": "https://www.sierrafishandpets.com/arrivals#collection",
        name: "Freshwater Fish & Aquatic Plants Livestock Feed",
        description:
          "Weekly livestock arrival feed and inventory for freshwater fish and aquatic plants at Sierra Fish & Pets.",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Product",
              name: "Lindernia Variegated",
              description: "Lindernia Variegated aquatic plant arrival.",
            },
            price: "9.99",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Product",
              name: "Hygro angustifolia",
              description: "Hygro angustifolia aquatic plant arrival.",
            },
            price: "9.99",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Product",
              name: "Green Frill",
              description: "Green Frill aquatic plant arrival.",
            },
            price: "9.99",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Product",
              name: "Polypterus teugelsi",
              description: "Polypterus teugelsi freshwater fish arrival.",
            },
            price: "9.99",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Product",
              name: "Polypterus senegalus",
              description: "Polypterus senegalus freshwater fish arrival.",
            },
            price: "9.99",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Product",
              name: "P. senegalus - Albino",
              description: "Albino Polypterus senegalus freshwater fish arrival.",
            },
            price: "9.99",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Product",
              name: "Kuhli Loach",
              description: "Kuhli Loach freshwater fish arrival.",
            },
            price: "9.99",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Product",
              name: "Danio- Giant",
              description: "Giant Danio freshwater fish arrival.",
            },
            price: "9.99",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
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
      <ArrivalsContainer initialCategory="freshwater" initialArrivals={arrivals} />
    </>
  );
}