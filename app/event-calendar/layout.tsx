import type { Metadata } from "next";
import { buildInnerPageSchema } from "@/lib/pageSchema";

export const metadata: Metadata = {
  title: "Events Calendar | Sierra Fish & Pets",
  description:
    "Explore upcoming pet events, adoption fairs, educational workshops, and in-store activities at Sierra Fish & Pets in Renton, WA.",
  alternates: {
    canonical: "https://www.sierrafishandpets.com/event-calendar",
  },
};

export default function EventCalendarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://www.sierrafishandpets.com/event-calendar#webpage",
        url: "https://www.sierrafishandpets.com/event-calendar",
        name: "Events Calendar | Sierra Fish & Pets",
        description:
          "Explore upcoming pet events, adoption fairs, educational workshops, and in-store activities at Sierra Fish & Pets in Renton, WA.",
        about: [
          {
            "@type": "DefinedTerm",
            name: "Event Calendar",
            description:
              "Schedule of upcoming pet events, workshops, and in-store activities at Sierra Fish & Pets.",
          },
          {
            "@type": "Service",
            name: "Pet Adoption Events",
            description:
              "Community pet adoption events hosted in-store to connect local pets with loving families.",
          },
          {
            "@type": "Service",
            name: "In-Store Events",
            description:
              "Educational workshops, adoption fairs, and special pet-focused community gatherings.",
          },
          {
            "@type": "DefinedTerm",
            name: "Store Tour & Loyalty Program",
            description:
              "Guided store tours and customer loyalty perks offered at Sierra Fish & Pets.",
          },
          {
            "@type": "DefinedTerm",
            name: "Holiday Store Hours",
            description:
              "Special operating schedules and holiday hours for Sierra Fish & Pets in Renton, WA.",
          },
        ],
        abstract:
          "The Events Calendar page for Sierra Fish & Pets provides visitors with a comprehensive schedule of upcoming pet adoption events, educational workshops, and in-store activities in Renton, WA. It highlights community engagement opportunities, store hours, loyalty programs, and specialized pet care offerings.",
        keywords: [
          "Events Calendar",
          "Pet Adoption Events",
          "In-Store Events",
          "Educational Workshops",
          "Renton WA",
          "Sierra Fish & Pets",
        ],
        mentions: [
          {
            "@type": "Organization",
            name: "Sierra Fish & Pets",
            url: "https://www.sierrafishandpets.com",
          },
          {
            "@type": "Service",
            name: "Aquarium Services",
            description: "Professional aquarium care and maintenance services.",
          },
          {
            "@type": "Service",
            name: "Aquarium Consulting & Design",
            description: "Expert consulting and custom design for aquariums.",
          },
          {
            "@type": "DefinedTerm",
            name: "Aquarium Philosophy",
            description: "Guiding principles for aquatic life management.",
          },
          {
            "@type": "Service",
            name: "Aquarium Installation",
            description: "Professional setup and installation of aquariums.",
          },
          {
            "@type": "Service",
            name: "Aqua Jet Water Cleaning System",
            description: "Advanced cleaning system for aquarium water maintenance.",
          },
          {
            "@type": "Service",
            name: "Aquarium Water Testing",
            description: "In-store water quality testing services.",
          },
          {
            "@type": "DefinedTerm",
            name: "Fish of the Month Club",
            description: "Exclusive club featuring highlighted aquatic species.",
          },
          {
            "@type": "Service",
            name: "Pet Nails and Wing Trim",
            description: "Grooming services including nail and wing trimming for pets.",
          },
          {
            "@type": "DefinedTerm",
            name: "Store Tour & Loyalty Program",
            description: "Guided store tours and customer loyalty rewards.",
          },
          {
            "@type": "Service",
            name: "Dog Adoption Events",
            description: "In-store events connecting dogs with prospective adopters.",
          },
          {
            "@type": "Service",
            name: "Special Order Animals",
            description: "Custom acquisition services for unique pets and aquatic life.",
          },
          {
            "@type": "DefinedTerm",
            name: "Bird Arrivals",
            description: "New bird species and livestock updates.",
          },
          {
            "@type": "DefinedTerm",
            name: "Freshwater Arrivals",
            description: "New freshwater fish species and livestock updates.",
          },
          {
            "@type": "DefinedTerm",
            name: "Saltwater Arrivals",
            description: "New saltwater marine life arrivals.",
          },
          {
            "@type": "DefinedTerm",
            name: "Reptile Arrivals",
            description: "New reptile and amphibian arrivals.",
          },
          {
            "@type": "DefinedTerm",
            name: "Small Animal Arrivals",
            description: "New small pet arrivals including rodents and rabbits.",
          },
          {
            "@type": "DefinedTerm",
            name: "Cat Arrivals",
            description: "New cat and kitten availability updates.",
          },
          {
            "@type": "DefinedTerm",
            name: "Dog Care Guides",
            description: "Informational resources for canine health and wellness.",
          },
          {
            "@type": "DefinedTerm",
            name: "Puppy Care Basics",
            description: "Foundational care guidelines for young puppies.",
          },
          {
            "@type": "DefinedTerm",
            name: "Dog Nutrition Guide",
            description: "Nutritional recommendations for canine diets.",
          },
          {
            "@type": "DefinedTerm",
            name: "Dog Training Essentials",
            description: "Basic training techniques and behavioral tips for dogs.",
          },
          {
            "@type": "DefinedTerm",
            name: "Dog Vaccination Schedule",
            description: "Recommended vaccination timelines for dogs.",
          },
          {
            "@type": "DefinedTerm",
            name: "Cat Care Guides",
            description: "Comprehensive resources for feline health and maintenance.",
          },
          {
            "@type": "DefinedTerm",
            name: "Cat Care Litter Train",
            description: "Instructions for litter box training cats.",
          },
          {
            "@type": "DefinedTerm",
            name: "Kitten Care",
            description: "Specialized care instructions for young kittens.",
          },
          {
            "@type": "DefinedTerm",
            name: "Aquarium Education",
            description: "Educational resources for aquatic hobbyists.",
          },
          {
            "@type": "DefinedTerm",
            name: "Setting Up A FW Aquarium",
            description: "Step-by-step guides for freshwater aquarium setup.",
          },
          {
            "@type": "DefinedTerm",
            name: "Types Of FW Fish",
            description: "Overview of various freshwater fish species.",
          },
          {
            "@type": "DefinedTerm",
            name: "FW Aquarium Checklist",
            description: "Essential equipment and supply checklist for freshwater tanks.",
          },
          {
            "@type": "DefinedTerm",
            name: "FW Care",
            description: "General freshwater maintenance protocols.",
          },
          {
            "@type": "DefinedTerm",
            name: "Goldfish In A Fishbowl",
            description: "Care guidelines and habitat requirements for goldfish.",
          },
          {
            "@type": "DefinedTerm",
            name: "Betta Fish Care",
            description: "Specialized care instructions for Betta fish.",
          },
          {
            "@type": "DefinedTerm",
            name: "Aquarium Water Change",
            description: "Procedures for maintaining healthy water chemistry through water changes.",
          },
          {
            "@type": "DefinedTerm",
            name: "Live Plant Care",
            description: "Cultivation and maintenance tips for live aquarium plants.",
          },
          {
            "@type": "DefinedTerm",
            name: "Axolotl Care",
            description: "Husbandry guidelines for axolotls.",
          },
          {
            "@type": "DefinedTerm",
            name: "Reptile Care",
            description: "General husbandry and habitat guidelines for reptiles.",
          },
          {
            "@type": "DefinedTerm",
            name: "Purchasing Reptiles",
            description: "Buyer's guide for selecting healthy reptiles.",
          },
          {
            "@type": "DefinedTerm",
            name: "Aquatic Turtle Care",
            description: "Habitat and dietary requirements for aquatic turtles.",
          },
          {
            "@type": "DefinedTerm",
            name: "Box Turtle Care",
            description: "Husbandry instructions for box turtles.",
          },
          {
            "@type": "DefinedTerm",
            name: "Bearded Dragon Care",
            description: "Care guidelines for bearded dragons.",
          },
          {
            "@type": "DefinedTerm",
            name: "Boa Care",
            description: "Husbandry requirements for boa constrictors.",
          },
          {
            "@type": "DefinedTerm",
            name: "Corn Snake Care",
            description: "Care instructions for corn snakes.",
          },
          {
            "@type": "DefinedTerm",
            name: "Emperor Scorpion Care",
            description: "Habitat and handling guidelines for emperor scorpions.",
          },
          {
            "@type": "DefinedTerm",
            name: "Bird Care Guides",
            description: "Nutritional and behavioral care guides for pet birds.",
          },
          {
            "@type": "DefinedTerm",
            name: "Basic Bird Care",
            description: "Foundational husbandry guidelines for avian pets.",
          },
          {
            "@type": "DefinedTerm",
            name: "Bird Foods To Avoid",
            description: "Toxic or harmful foods to keep away from pet birds.",
          },
          {
            "@type": "DefinedTerm",
            name: "Bird Training",
            description: "Methods for bonding and training pet birds.",
          },
          {
            "@type": "DefinedTerm",
            name: "Small Animal Care",
            description: "Husbandry guides for small mammals.",
          },
          {
            "@type": "DefinedTerm",
            name: "Chinchilla Care",
            description: "Care requirements for chinchillas.",
          },
          {
            "@type": "DefinedTerm",
            name: "Gerbil Care",
            description: "Habitat and dietary guidelines for gerbils.",
          },
          {
            "@type": "DefinedTerm",
            name: "Guinea Pig Care",
            description: "Care instructions for guinea pigs.",
          },
          {
            "@type": "DefinedTerm",
            name: "Hamster Care",
            description: "Husbandry guidelines for hamsters.",
          },
          {
            "@type": "DefinedTerm",
            name: "Rabbit Care",
            description: "Care requirements for pet rabbits.",
          },
          {
            "@type": "DefinedTerm",
            name: "Rat Care",
            description: "Husbandry guidelines for pet rats.",
          },
          {
            "@type": "DefinedTerm",
            name: "Gift cards",
            description: "Store gift cards available for purchase.",
          },
          {
            "@type": "DefinedTerm",
            name: "Coupons",
            description: "Promotional discounts and coupons.",
          },
          {
            "@type": "DefinedTerm",
            name: "Flyers",
            description: "In-store promotional flyers and circulars.",
          },
          {
            "@type": "DefinedTerm",
            name: "Customer Stories",
            description: "Testimonials and shared experiences from store patrons.",
          },
          {
            "@type": "DefinedTerm",
            name: "FAQ's",
            description: "Frequently asked questions regarding store policies and pet care.",
          },
          {
            "@type": "Service",
            name: "Aquarium Setup",
            description: "Professional setup services for aquariums.",
          },
          {
            "@type": "Service",
            name: "Aqua Jet Cleaning System",
            description: "Specialized high-performance tank cleaning service.",
          },
          {
            "@type": "Service",
            name: "In-Store Events",
            description: "Community gatherings and workshops hosted at the store.",
          },
          {
            "@type": "City",
            name: "Kent",
            containedInPlace: { "@type": "State", name: "Washington" },
          },
          {
            "@type": "City",
            name: "Tukwila",
            containedInPlace: { "@type": "State", name: "Washington" },
          },
          {
            "@type": "City",
            name: "SeaTac",
            containedInPlace: { "@type": "State", name: "Washington" },
          },
          {
            "@type": "City",
            name: "Covington",
            containedInPlace: { "@type": "State", name: "Washington" },
          },
          {
            "@type": "City",
            name: "Newcastle",
            containedInPlace: { "@type": "State", name: "Washington" },
          },
          {
            "@type": "City",
            name: "Bellevue",
            containedInPlace: { "@type": "State", name: "Washington" },
          },
          {
            "@type": "City",
            name: "Seattle",
            containedInPlace: { "@type": "State", name: "Washington" },
          },
          {
            "@type": "City",
            name: "Des Moines",
            containedInPlace: { "@type": "State", name: "Washington" },
          },
          {
            "@type": "City",
            name: "Maple Valley",
            containedInPlace: { "@type": "State", name: "Washington" },
          },
          {
            "@type": "City",
            name: "Renton",
            containedInPlace: { "@type": "State", name: "Washington" },
          },
          {
            "@type": "Organization",
            name: "Instagram",
            url: "https://www.instagram.com/SierraFishandPets/",
          },
          {
            "@type": "Organization",
            name: "Facebook",
            url: "https://www.facebook.com/SierraFishandPets/",
          },
          {
            "@type": "Organization",
            name: "YouTube",
            url: "https://www.youtube.com/channel/UCniMRwcin9mKyM7AKFc8pwA",
          },
          {
            "@type": "Organization",
            name: "Yelp",
            url: "https://www.yelp.com/biz/sierra-fish-and-pets-renton",
          },
          {
            "@type": "Organization",
            name: "Visa",
            url: "https://www.sierrafishandpets.com/_next/image?url=%2Fimages%2Flogo%2Fvisa.png&w=128&q=75",
          },
          {
            "@type": "Organization",
            name: "Mastercard",
            url: "https://www.sierrafishandpets.com/_next/image?url=%2Fimages%2Flogo%2Fmastercard.png&w=128&q=75",
          },
          { "@type": "DefinedTerm", name: "Holiday Store Hours" },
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
        breadcrumb: { "@id": "https://www.sierrafishandpets.com/event-calendar#breadcrumb" },
        mainEntity: { "@id": "https://www.sierrafishandpets.com/#localbusiness" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.sierrafishandpets.com/event-calendar#breadcrumb",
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
            name: "Event Calendar",
            item: "https://www.sierrafishandpets.com/event-calendar",
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
