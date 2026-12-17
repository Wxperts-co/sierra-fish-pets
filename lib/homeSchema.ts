import {
  CANONICAL_ORG_ID,
  CANONICAL_WEBSITE_ID,
  CANONICAL_ORGANIZATION_ENTITY,
  CANONICAL_AGGREGATE_RATING,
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
      creator: {
        "@type": "Organization",
        name: "Wxperts Inc.",
        url: "https://www.wxperts.co",
      },
    },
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
      about: {
        "@id": CANONICAL_ORG_ID,
      },
      mainEntity: {
        "@id": CANONICAL_ORG_ID,
      },
      creator: {
        "@type": "Organization",
        name: "Wxperts Inc.",
        url: "https://www.wxperts.co",
      },
    },
    {
      ...CANONICAL_ORGANIZATION_ENTITY,
      aggregateRating: CANONICAL_AGGREGATE_RATING,
      description:
        "Renton's premier local pet store and custom aquarium specialist, proudly serving the community with premium pet supplies and expert aquatic services since 1972.",
      knowsAbout: [
        "Pet Supplies",
        "Tropical Fish",
        "Dog Food",
        "Cat Food",
        "Reptiles",
        "Custom Aquarium Design",
        "Aquarium Maintenance",
        "Aquarium Installation",
        "Pet Grooming Services",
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
                "Custom aquarium design and consulting for homes and offices.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Aquarium Installation",
              description:
                "Professional aquarium setup and installation services.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Aqua Jet Water Cleaning System",
              description:
                "Advanced cleaning and maintenance solutions for aquariums.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Aquarium Water Testing",
              description:
                "In-store water testing for freshwater and saltwater setups.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Pet Nails and Wing Trim",
              description:
                "Grooming services for birds and small pets including nail and wing trimming.",
            },
          },
        ],
      },
    },
  ],
};
