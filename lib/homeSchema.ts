import {
  CANONICAL_ORG_ID,
  CANONICAL_WEBSITE_ID,
  CANONICAL_ORGANIZATION_ENTITY,
  CANONICAL_AGGREGATE_RATING,
  WXPERTS_CREATOR,
  WXPERTS_MAINTAINER,
} from "./organizationSchema";
import reviewsData from "@/data/reviews.json";

export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": CANONICAL_WEBSITE_ID,
      url: "https://www.sierrafishandpets.com/",
      name: "Sierra Fish & Pets",
      publisher: {
        "@id": CANONICAL_ORG_ID,
      },
      creator: WXPERTS_CREATOR,
      maintainer: WXPERTS_MAINTAINER,
    },
    {
      ...CANONICAL_ORGANIZATION_ENTITY,
      aggregateRating: CANONICAL_AGGREGATE_RATING,
      telephone: ["+1-425-226-3215", "+1-530-671-1147"],
      description:
        "Renton’s premier local pet store and custom aquarium specialist, offering premium pet supplies, tropical fish, dog & cat food, reptiles, and professional aquarium design and maintenance since 1972.",
      knowsAbout: [
        "Pet Supplies",
        "Aquarium Design and Installation",
        "Tropical Fish Husbandry",
        "Freshwater and Saltwater Aquariums",
        "Dog and Cat Nutrition",
        "Reptile and Bird Care",
      ],
      review: reviewsData.slice(0, 5).map((rev) => ({
        "@type": "Review",
        author: {
          "@type": "Person",
          name: rev.name,
        },
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
          bestRating: "5",
          worstRating: "1",
        },
        reviewBody: rev.review,
        publisher: {
          "@type": "Organization",
          name: "Google",
        },
        itemReviewed: {
          "@id": CANONICAL_ORG_ID,
        },
      })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Pet Store Products and Aquarium Services",
        itemListElement: [
          {
            "@type": "OfferCatalog",
            name: "Freshwater & Saltwater Fish",
            description:
              "Weekly arrivals of tropical freshwater and saltwater fish, including African cichlids, livebearers, gobies, knifefish, and bichirs.",
          },
          {
            "@type": "OfferCatalog",
            name: "Dog & Cat Food and Supplies",
            description:
              "Premium pet food, daily kibble, harnesses, chew toys, cat litter, and scratching posts backed by a 100% taste guarantee.",
          },
          {
            "@type": "OfferCatalog",
            name: "Bird & Reptile Supplies",
            description:
              "Bird cages, perches, species-specific seed mixes, terrarium setups, heat lamps, and live feeder insects.",
          },
          {
            "@type": "Service",
            name: "Custom Aquarium Design, Installation & Maintenance",
            description:
              "Professional aquarium design, installation, consulting, relocation, and maintenance services for homes and offices.",
          },
          {
            "@type": "Service",
            name: "Aquarium Water Testing",
            description: "In-store aquarium water testing and analysis services.",
          },
          {
            "@type": "Service",
            name: "Pet Grooming & Care Services",
            description: "Pet nails and wing trim services for birds and small pets.",
          },
          {
            "@type": "Service",
            name: "Dog Adoption Events",
            description:
              "Monthly dog adoption events hosted every second and fourth weekend of the month.",
          },
        ],
      },
    },
  ],
};

export const homePageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.sierrafishandpets.com/#webpage",
      url: "https://www.sierrafishandpets.com/",
      name: "Sierra Fish & Pets | Renton Pet Store & Aquariums WA",
      description:
        "Shop premium pet supplies, tropical fish, dog & cat food, reptiles, and custom aquarium design & maintenance at Sierra Fish & Pets in Renton, WA.",
      isPartOf: {
        "@id": CANONICAL_WEBSITE_ID,
      },
      about: [
        {
          "@id": CANONICAL_ORG_ID,
        },
        {
          "@type": "Service",
          name: "Custom Aquarium Design & Installation",
          description:
            "Professional aquarium design, installation, consulting, and maintenance services for homes and offices in Renton, WA.",
        },
        {
          "@type": "Service",
          name: "Freshwater & Saltwater Fish",
          description:
            "Weekly arrivals of diverse freshwater and saltwater fish, including African cichlids, livebearers, gobies, knifefish, and bichirs.",
        },
        {
          "@type": "Service",
          name: "Dog & Cat Supplies",
          description:
            "Premium pet food, daily kibble, harnesses, chew toys, cat litter, scratching posts, and accessories with a 100% taste guarantee.",
        },
        {
          "@type": "Service",
          name: "Bird & Reptile Supplies",
          description:
            "Specialized bird cages, perches, species-specific seed mixes, terrarium setups, heat lamps, and live feeder insects.",
        },
        {
          "@type": "Service",
          name: "Dog Adoption Events",
          description:
            "Community pet adoption events hosted in partnership with local rescues.",
        },
      ],
      mainEntity: {
        "@id": CANONICAL_ORG_ID,
      },
      abstract:
        "Sierra Fish & Pets is Renton, Washington’s premier 7,200-square-foot local pet store and custom aquarium specialist, proudly serving the community since 1972. The business provides comprehensive pet supplies for dogs, cats, birds, reptiles, and small animals, alongside expert custom aquarium design, installation, and maintenance services. Backed by decades of family ownership and experienced hobbyist staff, Sierra Fish & Pets offers weekly freshwater and saltwater fish arrivals, dog adoption events, and a 100% taste guarantee on pet food.",
      keywords: [
        "Sierra Fish & Pets",
        "Renton pet store",
        "custom aquarium specialist",
        "tropical fish",
        "dog and cat food",
        "reptile supplies",
        "aquarium installation",
        "aquarium maintenance",
        "African cichlids",
        "pet supplies Renton WA",
      ],
      mentions: [
        { "@type": "Organization", name: "Sierra Fish & Pets" },
        { "@type": "Thing", name: "Dog Food" },
        { "@type": "Thing", name: "Cat Food" },
        { "@type": "Thing", name: "Freshwater Fish" },
        { "@type": "Thing", name: "Saltwater Fish" },
        { "@type": "Thing", name: "Reptile Supplies" },
        { "@type": "Thing", name: "Bird Supplies" },
        { "@type": "Thing", name: "Small Animal Supplies" },
        { "@type": "Service", name: "Aquarium Design & Installation" },
        { "@type": "Service", name: "Aquarium Consulting & Design" },
        { "@type": "Service", name: "Aquarium Installation" },
        { "@type": "Service", name: "Aqua Jet Water Cleaning System" },
        { "@type": "Service", name: "Aquarium Water Testing" },
        { "@type": "Service", name: "Fish of the Month Club" },
        { "@type": "Service", name: "Pet Nails and Wing Trim" },
        { "@type": "Service", name: "Store Tour & Loyalty Program" },
        { "@type": "Service", name: "Dog Adoption Events" },
        { "@type": "Service", name: "Special Order Animals" },
        { "@type": "DefinedTerm", name: "Aquarium Philosophy" },
        { "@type": "DefinedTerm", name: "Aquatic Section" },
        { "@type": "DefinedTerm", name: "African Cichlids" },
        { "@type": "DefinedTerm", name: "Livebearers" },
        { "@type": "DefinedTerm", name: "Gobies" },
        { "@type": "DefinedTerm", name: "Knifefish" },
        { "@type": "DefinedTerm", name: "Bichirs" },
        { "@type": "Organization", name: "DoorDash" },
        { "@type": "Organization", name: "Amazon" },
        { "@type": "City", name: "Renton" },
        { "@type": "AdministrativeArea", name: "Washington" },
        { "@type": "Place", name: "Uwajimaya parking lot" },
      ],
      creator: WXPERTS_CREATOR,
      maintainer: WXPERTS_MAINTAINER,
    },
  ],
};
