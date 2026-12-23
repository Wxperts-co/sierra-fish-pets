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
      email: "jonas@sierrafishandpets.net",
      description:
        "Renton's premier local pet store and custom aquarium specialist, providing premium pet supplies, tropical fish, pet food, and custom aquarium services since 1972.",
      knowsAbout: [
        "Aquarium Mastery & Custom Design",
        "Full-Line Community Pet Expertise",
        "Freshwater and Saltwater Aquariums",
        "Reptile and Small Animal Care",
        "Dog and Cat Nutrition & Supplies",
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
        name: "Pet Supplies and Aquarium Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Aquarium Consulting & Design",
              description:
                "Professional design, installation, and relocation of custom aquariums for residential and commercial spaces.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Aquarium Maintenance & Water Testing",
              description:
                "Professional tank maintenance, cleaning systems, and water testing services.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Pet Grooming and Care Services",
              description: "In-store pet nail trimming and wing trimming services.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Dog & Cat Food and Supplies",
              description:
                "Premium everyday kibble, harnesses, chew toys, litter, scratching posts, and 100% taste-guaranteed pet food.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Freshwater & Saltwater Fish and Supplies",
              description:
                "Extensive selection of African cichlids, livebearers, gobies, knifefish, bichirs, live plants, and reef-keeping dry goods.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Bird & Reptile Supplies",
              description:
                "Cages, perches, species-specific seed mixes, terrarium setups, heat lamps, and live feeder insects.",
            },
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
          name: "Aquarium Consulting & Design",
          description:
            "Professional custom aquarium design, installation, relocation, and maintenance services for homes and offices in Renton, WA.",
        },
        {
          "@type": "Service",
          name: "Same-Day Pet Supply Delivery",
          description:
            "Local pet supply and food delivery services available through DoorDash for convenience.",
        },
        {
          "@type": "Service",
          name: "Dog Adoption Events",
          description:
            "Monthly community pet adoption events held every third weekend in partnership with local rescues.",
        },
        {
          "@type": "Service",
          name: "Premium Pet Food and Supplies",
          description:
            "Comprehensive retail stock of specialized nutrition, toys, and habitat gear for dogs, cats, birds, reptiles, and fish.",
        },
        {
          "@type": "DefinedTerm",
          name: "Cichlid Wall & Specialty Aquatic Stock",
          description:
            "Signature in-store aquatic showcase featuring extensive freshwater cichlids, livebearers, gobies, knifefish, and bichirs.",
        },
      ],
      mainEntity: {
        "@id": CANONICAL_ORG_ID,
      },
      abstract:
        "Sierra Fish & Pets is Renton's premier local pet store and custom aquarium specialist, proudly serving the community with premium pet supplies and expert aquatic services since 1972. Spanning a 7,200-square-foot flagship location, the business provides specialized nutrition, toys, and habitat gear for dogs, cats, birds, reptiles, and freshwater or saltwater fish. Backed by expert husbandry, same-day delivery, and professional tank installation, Sierra Fish & Pets delivers an unmatched local retail and aquarium experience.",
      keywords: [
        "Sierra Fish & Pets",
        "Pet Store",
        "Aquarium Design",
        "Tropical Fish",
        "Renton Pet Supplies",
        "Custom Aquariums",
        "Dog Adoption",
        "Reptile Supplies",
      ],
      mentions: [
        { "@type": "Organization", name: "Sierra Fish & Pets" },
        { "@type": "City", name: "Renton" },
        { "@type": "AdministrativeArea", name: "WA" },
        { "@type": "DefinedTerm", name: "Aquarium Services" },
        { "@type": "Service", name: "Aquarium Consulting & Design" },
        { "@type": "DefinedTerm", name: "Aquarium Philosophy" },
        { "@type": "DefinedTerm", name: "Aquarium Installation" },
        { "@type": "DefinedTerm", name: "Aqua Jet Water Cleaning System" },
        { "@type": "DefinedTerm", name: "In-Store Services" },
        { "@type": "DefinedTerm", name: "Aquarium Water Testing" },
        { "@type": "DefinedTerm", name: "Fish of the Month Club" },
        { "@type": "Service", name: "Pet Nails and Wing Trim" },
        { "@type": "DefinedTerm", name: "Store Tour & Loyalty Program" },
        { "@type": "Service", name: "Dog Adoption Events" },
        { "@type": "Service", name: "Special Order Animals" },
        { "@type": "Organization", name: "Brands" },
        { "@type": "Organization", name: "All Brands" },
        { "@type": "Organization", name: "Dog Brands" },
        { "@type": "Organization", name: "Cat Brands" },
        { "@type": "Organization", name: "Aquatic Brands" },
        { "@type": "Organization", name: "Reptile Brands" },
        { "@type": "DefinedTerm", name: "Event calender" },
        { "@type": "DefinedTerm", name: "Arrivals" },
        { "@type": "DefinedTerm", name: "Bird Arrivals" },
        { "@type": "DefinedTerm", name: "Freshwater Arrivals" },
        { "@type": "DefinedTerm", name: "Saltwater Arrivals" },
        { "@type": "DefinedTerm", name: "Reptile Arrivals" },
        { "@type": "DefinedTerm", name: "Small Animal Arrivals" },
        { "@type": "DefinedTerm", name: "Cat Arrivals" },
        { "@type": "DefinedTerm", name: "Dog" },
        { "@type": "DefinedTerm", name: "Cat" },
        { "@type": "DefinedTerm", name: "Aquatic" },
        { "@type": "DefinedTerm", name: "Reptile" },
        { "@type": "DefinedTerm", name: "Bird" },
        { "@type": "DefinedTerm", name: "Small animal" },
        { "@type": "DefinedTerm", name: "Sierra Edu" },
        { "@type": "DefinedTerm", name: "Dog Care Guides" },
        { "@type": "DefinedTerm", name: "Puppy Care Basics" },
        { "@type": "DefinedTerm", name: "Dog Nutrition Guide" },
        { "@type": "DefinedTerm", name: "Dog Training Essentials" },
        { "@type": "DefinedTerm", name: "Dog Vaccination Schedule" },
        { "@type": "DefinedTerm", name: "Cat Care Guides" },
        { "@type": "DefinedTerm", name: "Cat Care" },
        { "@type": "DefinedTerm", name: "Litter Train Kitten" },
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
        { "@type": "DefinedTerm", name: "Gallery" },
        { "@type": "DefinedTerm", name: "Gift cards" },
        { "@type": "DefinedTerm", name: "Coupons" },
        { "@type": "DefinedTerm", name: "Flyers" },
        { "@type": "DefinedTerm", name: "Customer Stories" },
        { "@type": "DefinedTerm", name: "FAQ's" },
        { "@type": "DefinedTerm", name: "Fish" },
        { "@type": "DefinedTerm", name: "Small Pet" },
        { "@type": "DefinedTerm", name: "Other Pet" },
        { "@type": "Organization", name: "Amazon" },
        { "@type": "Organization", name: "DoorDash" },
        { "@type": "Organization", name: "YouTube" },
        { "@type": "Place", name: "Uwajimaya parking lot" },
        { "@type": "DefinedTerm", name: "Freshwater Aquarium Setup" },
        { "@type": "DefinedTerm", name: "Pond Maintenance" },
        { "@type": "DefinedTerm", name: "Water Plant Care" },
        { "@type": "DefinedTerm", name: "100% Taste Guarantee" },
        { "@type": "DefinedTerm", name: "Weekly Fish Arrivals" },
        { "@type": "DefinedTerm", name: "Same-Day Delivery" },
        { "@type": "DefinedTerm", name: "Rewards" },
        { "@type": "DefinedTerm", name: "7,200-Square-Foot Flagship Store" },
        { "@type": "DefinedTerm", name: "Cichlid Wall" },
      ],
      creator: WXPERTS_CREATOR,
      maintainer: WXPERTS_MAINTAINER,
    },
  ],
};
