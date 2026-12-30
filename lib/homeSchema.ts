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
      telephone: ["+1-425-226-3215"],
      email: "jonas@sierrafishandpets.net",
      description:
        "Renton's premier 7,200-square-foot local pet store and custom aquarium specialist, offering premium pet supplies, tropical fish, pet food, and professional aquarium services since 1972.",
      knowsAbout: [
        "Aquarium Mastery & Custom Design",
        "Full-Line Community Pet Expertise",
        "Tropical Freshwater and Saltwater Fish",
        "Dog and Cat Nutrition & Supplies",
        "Reptile and Bird Habitat Essentials",
        "Professional Aquarium Installation and Maintenance",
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
        name: "Pet Supplies & Aquatic Services Catalog",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Aquarium Consulting & Design",
              description:
                "Professional design and consulting services for custom home and office aquariums.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Aquarium Installation & Maintenance",
              description:
                "Expert tank setup, relocation, plumbing, and ongoing maintenance including water cleaning.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Fish of the Month Club",
              description:
                "Exclusive club membership delivering regular featured freshwater and saltwater fish arrivals.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Pet Nails and Wing Trim",
              description: "In-store grooming assistance for birds and small animals.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Dog & Cat Pet Food and Supplies",
              description:
                "High-quality everyday kibble, harnesses, toys, litter, scratching posts, and accessories with 100% taste guarantee.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Bird & Reptile Supplies",
              description:
                "Species-specific seed mixes, cages, perches, terrarium setups, heat lamps, and live feeder insects.",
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
            "Professional custom aquarium design, consulting, installation, and ongoing maintenance for residential and commercial spaces in Renton, WA.",
        },
        {
          "@type": "Service",
          name: "Fish of the Month Club",
          description:
            "Exclusive membership club providing regular selections of freshwater and saltwater fish arrivals for aquarium hobbyists.",
        },
        {
          "@type": "Service",
          name: "Dog & Cat Food and Supplies",
          description:
            "Premium quality pet nutrition, daily kibble, toys, treats, and accessories backed by a 100% taste guarantee.",
        },
        {
          "@type": "Service",
          name: "Pet Nails and Wing Trim",
          description:
            "In-store grooming and care services including nail clipping and wing trimming for birds and small animals.",
        },
        {
          "@type": "DefinedTerm",
          name: "Aquarium Philosophy & Husbandry",
          description:
            "Decades of expert-led aquatic care methodology, cichlid wall curation, and specialized fishkeeping guidance.",
        },
      ],
      mainEntity: {
        "@id": CANONICAL_ORG_ID,
      },
      abstract:
        "Sierra Fish & Pets is Renton, Washington's premier 7,200-square-foot local pet store and custom aquarium specialist, proudly serving the community since 1972. The business delivers comprehensive pet supplies, rare freshwater and saltwater fish, reptile and bird care essentials, and expert aquarium design, installation, and maintenance services. Driven by a family-founded philosophy of specialized expertise and personalized customer care, Sierra Fish & Pets provides trusted local guidance, same-day delivery via DoorDash, and an exclusive 100% taste guarantee.",
      keywords: [
        "Sierra Fish & Pets",
        "Renton pet store",
        "custom aquarium specialist",
        "tropical fish",
        "aquarium consulting and design",
        "freshwater fish",
        "saltwater fish",
        "dog food",
        "cat supplies",
        "reptile supplies",
        "bird supplies",
        "aquarium maintenance",
        "Fish of the Month Club",
        "DoorDash delivery",
        "Uwajimaya parking lot",
        "cichlid wall",
      ],
      mentions: [
        { "@type": "Organization", name: "Sierra Fish & Pets" },
        { "@type": "City", name: "Renton" },
        { "@type": "State", name: "Washington" },
        { "@type": "DefinedTerm", name: "Aquarium Services" },
        { "@type": "Service", name: "Aquarium Consulting & Design" },
        { "@type": "DefinedTerm", name: "Aquarium Philosophy" },
        { "@type": "Service", name: "Aquarium Installation" },
        { "@type": "Service", name: "Aqua Jet Water Cleaning System" },
        { "@type": "Service", name: "Aquarium Water Testing" },
        { "@type": "Service", name: "Fish of the Month Club" },
        { "@type": "Service", name: "Pet Nails and Wing Trim" },
        { "@type": "Service", name: "Store Tour & Loyalty Program" },
        { "@type": "Thing", name: "Dog Adoption Events" },
        { "@type": "Service", name: "Special Order Animals" },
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
        { "@type": "Thing", name: "Gift cards" },
        { "@type": "DefinedTerm", name: "Coupons" },
        { "@type": "DefinedTerm", name: "Flyers" },
        { "@type": "DefinedTerm", name: "Customer Stories" },
        { "@type": "DefinedTerm", name: "FAQ's" },
        { "@type": "Thing", name: "Bird Arrivals" },
        { "@type": "Thing", name: "Freshwater Arrivals" },
        { "@type": "Thing", name: "Saltwater Arrivals" },
        { "@type": "Thing", name: "Reptile Arrivals" },
        { "@type": "Thing", name: "Small Animal Arrivals" },
        { "@type": "Thing", name: "Cat Arrivals" },
        { "@type": "DefinedTerm", name: "Dog Care" },
        { "@type": "DefinedTerm", name: "Aquatic" },
        { "@type": "DefinedTerm", name: "Reptile" },
        { "@type": "DefinedTerm", name: "Bird" },
        { "@type": "DefinedTerm", name: "Small animal" },
        { "@type": "Thing", name: "Amazon Storefront" },
        { "@type": "DefinedTerm", name: "VIP Pet Perks" },
        { "@type": "Service", name: "Same-Day Delivery" },
        { "@type": "Organization", name: "DoorDash" },
        { "@type": "DefinedTerm", name: "100% Taste Guarantee" },
        { "@type": "Place", name: "Uwajimaya parking lot" },
        { "@type": "Organization", name: "YouTube" },
        { "@type": "Organization", name: "Instagram" },
        { "@type": "Organization", name: "Facebook" },
        { "@type": "Organization", name: "Yelp" },
        { "@type": "DefinedTerm", name: "Rewards" },
        { "@type": "DefinedTerm", name: "Uwajimaya parking lot (physical location/structure)" },
      ],
      creator: WXPERTS_CREATOR,
      maintainer: WXPERTS_MAINTAINER,
    },
  ],
};
