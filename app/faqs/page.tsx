import React from "react";
import type { Metadata } from "next";
import FaqClient from "@/components/faqs/FaqClient";
import faqData from "@/data/faq.json";
import {
  CANONICAL_ORG_ID,
  CANONICAL_WEBSITE_ID,
  WXPERTS_CREATOR,
  WXPERTS_MAINTAINER,
} from "@/lib/organizationSchema";

export const metadata: Metadata = {
  title: "Pet Store & Aquarium FAQ | Sierra Fish & Pets Renton",
  description:
    "Get answers to FAQs on pet supplies, freshwater & saltwater fish, custom aquariums, water testing, and store hours at Sierra Fish & Pets in Renton, WA.",
  keywords: [
    "sierra fish and pets faq",
    "frequently asked questions pet store renton",
    "pet store faq renton wa",
    "free aquarium water testing renton",
    "custom aquarium installation seattle",
    "freshwater and saltwater fish renton",
    "pet nail trimming renton wa",
    "dog adoption events renton wa",
    "fish of the month club sierra pets",
    "sierra fish and pets store hours",
    "pet supplies renton wa",
  ],
  alternates: {
    canonical: "https://www.sierrafishandpets.com/faqs",
  },
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
  },
  openGraph: {
    title: "Pet Store & Aquarium FAQ | Sierra Fish & Pets Renton",
    description:
      "Get answers to FAQs on pet supplies, freshwater & saltwater fish, custom aquariums, water testing, and store hours at Sierra Fish & Pets in Renton, WA.",
    url: "https://www.sierrafishandpets.com/faqs",
    siteName: "Sierra Fish & Pets",
    images: [
      {
        url: "https://www.sierrafishandpets.com/images/banner/shophero3.png",
        width: 1200,
        height: 630,
        alt: "Frequently Asked Questions - Sierra Fish & Pets Renton, WA",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pet Store & Aquarium FAQ | Sierra Fish & Pets Renton",
    description:
      "Get answers to FAQs on pet supplies, freshwater & saltwater fish, custom aquariums, water testing, and store hours at Sierra Fish & Pets in Renton, WA.",
    images: ["https://www.sierrafishandpets.com/images/banner/shophero3.png"],
  },
};

export default function FaqPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.sierrafishandpets.com/faqs#webpage",
        url: "https://www.sierrafishandpets.com/faqs",
        name: "Pet Store & Aquarium FAQ | Sierra Fish & Pets Renton",
        description:
          "Get answers to FAQs on pet supplies, freshwater & saltwater fish, custom aquariums, water testing, and store hours at Sierra Fish & Pets in Renton, WA.",
        about: [
          {
            "@type": "Service",
            name: "Aquarium Maintenance & Water Testing",
            description:
              "Providing 100% free multi-parameter aquarium water testing and professional guidance on water chemistry to ensure a thriving aquatic environment.",
          },
          {
            "@type": "Service",
            name: "Freshwater & Saltwater Livestock Supply",
            description:
              "Weekly arrivals of freshwater and saltwater fish, aquatic plants, and livestock selections for hobbyists in Renton, WA.",
          },
          {
            "@type": "Service",
            name: "Pet Grooming & Nail Care",
            description:
              "Walk-in pet nail trims and wing trims offered 7 days a week for dogs, birds, and small pets.",
          },
          {
            "@type": "Service",
            name: "Custom Aquariums & Installation",
            description:
              "Custom aquarium design and installation tailored to specific spaces, budgets, and aquatic livestock needs.",
          },
          {
            "@type": "DefinedTerm",
            name: "O'Fishal Fish of the Month Club",
            description:
              "Youth and community program offering educational rewards and club activities for aquarium enthusiasts.",
          },
        ],
        abstract:
          "The Sierra Fish & Pets FAQ page provides comprehensive guidance on aquarium maintenance, livestock care, free water testing services, pet grooming, and store policies in Renton, WA. It addresses common customer inquiries regarding freshwater and saltwater fish, pet supplies, custom tank design, adoption events, and store operating hours.",
        keywords: [
          "Pet Store FAQ",
          "Aquarium Care",
          "Free Water Testing",
          "Freshwater Fish",
          "Saltwater Fish",
          "Pet Grooming",
          "Renton WA",
          "Sierra Fish & Pets",
        ],
        mentions: [
          {
            "@type": "Organization",
            name: "Sierra Fish & Pets",
            url: "https://www.sierrafishandpets.com",
          },
          { "@type": "Service", name: "Aquarium Services" },
          { "@type": "Service", name: "Aquarium Consulting & Design" },
          { "@type": "Service", name: "Aquarium Philosophy" },
          { "@type": "Service", name: "Aquarium Installation" },
          { "@type": "Service", name: "Aqua Jet Water Cleaning System" },
          { "@type": "Service", name: "In-Store Services" },
          { "@type": "Service", name: "Aquarium Water Testing" },
          { "@type": "DefinedTerm", name: "Fish of the Month Club" },
          { "@type": "Service", name: "Pet Nails and Wing Trim" },
          { "@type": "Service", name: "Store Tour & Loyalty Program" },
          {
            "@type": "Event",
            name: "Dog Adoption Events",
            startDate: "2026-01-01",
            location: {
              "@type": "Place",
              name: "Sierra Fish & Pets",
              address: "601 S Grady Way Suite M, Renton, WA 98057",
            },
          },
          { "@type": "Service", name: "Special Order Animals" },
          { "@type": "DefinedTerm", name: "Brands" },
          { "@type": "DefinedTerm", name: "Dog Brands" },
          { "@type": "DefinedTerm", name: "Cat Brands" },
          { "@type": "DefinedTerm", name: "Aquatic Brands" },
          { "@type": "DefinedTerm", name: "Reptile Brands" },
          { "@type": "DefinedTerm", name: "Event calendar" },
          { "@type": "Thing", name: "Bird Arrivals" },
          { "@type": "Thing", name: "Freshwater Arrivals" },
          { "@type": "Thing", name: "Saltwater Arrivals" },
          { "@type": "Thing", name: "Reptile Arrivals" },
          { "@type": "Thing", name: "Small Animal Arrivals" },
          { "@type": "Thing", name: "Cat Arrivals" },
          { "@type": "DefinedTerm", name: "Dog Care Guides" },
          { "@type": "DefinedTerm", name: "Puppy Care Basics" },
          { "@type": "DefinedTerm", name: "Dog Nutrition Guide" },
          { "@type": "DefinedTerm", name: "Dog Training Essentials" },
          { "@type": "DefinedTerm", name: "Dog Vaccination Schedule" },
          { "@type": "DefinedTerm", name: "Cat Care Guides" },
          { "@type": "DefinedTerm", name: "Cat Care Litter Train" },
          { "@type": "DefinedTerm", name: "Kitten" },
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
          { "@type": "DefinedTerm", name: "Store" },
          { "@type": "DefinedTerm", name: "Dog/Cat" },
          { "@type": "DefinedTerm", name: "Fish" },
          { "@type": "DefinedTerm", name: "Reptiles" },
          { "@type": "DefinedTerm", name: "Bird" },
          { "@type": "DefinedTerm", name: "Small Pet" },
          { "@type": "Thing", name: "Gift cards" },
          { "@type": "DefinedTerm", name: "Coupons" },
          { "@type": "DefinedTerm", name: "Flyers" },
          { "@type": "DefinedTerm", name: "Customer Stories" },
          { "@type": "DefinedTerm", name: "FAQ's" },
          { "@type": "DefinedTerm", name: "Pet Store Policies" },
          { "@type": "DefinedTerm", name: "Affiliate Program" },
          { "@type": "DefinedTerm", name: "Customer Service" },
          { "@type": "DefinedTerm", name: "Track Order" },
          { "@type": "DefinedTerm", name: "Returns & Refunds" },
          { "@type": "DefinedTerm", name: "Shipping Info" },
          { "@type": "DefinedTerm", name: "Pet Store Locator" },
          { "@type": "DefinedTerm", name: "In-Store Events" },
          { "@type": "City", name: "Renton" },
          { "@type": "AdministrativeArea", name: "WA" },
          { "@type": "DefinedTerm", name: "98057" },
          { "@type": "City", name: "Kent" },
          { "@type": "City", name: "Tukwila" },
          { "@type": "City", name: "SeaTac" },
          { "@type": "City", name: "Covington" },
          { "@type": "City", name: "Newcastle" },
          { "@type": "City", name: "Bellevue" },
          { "@type": "City", name: "Seattle" },
          { "@type": "City", name: "Des Moines" },
          { "@type": "City", name: "Maple Valley" },
          {
            "@type": "Organization",
            name: "Instagram",
            url: "https://www.instagram.com/sierraspetswa/",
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
          { "@type": "DefinedTerm", name: "Multi-parameter water testing" },
          { "@type": "DefinedTerm", name: "Filtration" },
          { "@type": "DefinedTerm", name: "Lighting" },
          { "@type": "DefinedTerm", name: "Aquascaping products" },
          { "@type": "DefinedTerm", name: "URL structures" },
          { "@type": "DefinedTerm", name: "FAQ schema markup" },
          { "@type": "DefinedTerm", name: "Blogs" },
          { "@type": "DefinedTerm", name: "Rewards" },
          { "@type": "DefinedTerm", name: "Contact Us" },
          { "@type": "DefinedTerm", name: "Aquarium Setup" },
          { "@type": "DefinedTerm", name: "601 S Grady Way Suite M" },
          { "@type": "DefinedTerm", name: "WA 98057" },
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
        breadcrumb: { "@id": "https://www.sierrafishandpets.com/faqs#breadcrumb" },
        mainEntity: { "@id": "https://www.sierrafishandpets.com/faqs#faq" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.sierrafishandpets.com/faqs#breadcrumb",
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
            name: "FAQ's",
            item: "https://www.sierrafishandpets.com/faqs",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.sierrafishandpets.com/faqs#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What types of pets, products and supplies can customers find at Sierra Fish & Pets?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We are a full-service pet store offering food, toys, accessories, habitats and care supplies for dogs, cats, fish, birds, reptiles, small pets and more in Renton, WA. The store also carries freshwater and saltwater fish, aquatic supplies and specialized products for different pet-care needs.",
            },
          },
          {
            "@type": "Question",
            name: "Do you offer fresh fish and aquatic livestock for different types of aquariums?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. We receive freshwater and saltwater fish every week giving aquarium hobbyists access to regularly changing livestock selections. The store also supports both freshwater and saltwater aquarium setups with fish, aquatic plants, food, filtration, lighting, aquascaping products and other aquarium supplies.",
            },
          },
          {
            "@type": "Question",
            name: "What aquarium services do you provide for new and existing tank owners?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We offer professional guidance on aquarium maintenance, freshwater and saltwater fish care, specialized water testing, livestock health, and equipment setup.",
            },
          },
          {
            "@type": "Question",
            name: "Can you design a custom aquarium based on my space, budget and aquatic needs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, our team provides aquarium consulting and custom design services tailored to your specific space, budget, and livestock requirements.",
            },
          },
          {
            "@type": "Question",
            name: "What does Sierra Fish & Pets check during an aquarium water test?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We provide 100% free multi-parameter water testing. Bring 1 cup of aquarium water anytime for an instant health check.",
            },
          },
          {
            "@type": "Question",
            name: "How do dog adoption events at Sierra Fish & Pets, Renton, WA work?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We host regular dog adoption events in partnership with rescue organizations at our Renton location. Check our event calendar for upcoming dates.",
            },
          },
          {
            "@type": "Question",
            name: "Do you offer grooming or basic care services for pets?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, we offer walk-in pet nail trims and wing trims 7 days a week.",
            },
          },
          {
            "@type": "Question",
            name: "What is the O'Fishal Fish of the Month Club at Sierra Fish & Pets?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The O'Fishal Fish of the Month Club is our educational youth and community program offering rewards and club activities for aquarium enthusiasts.",
            },
          },
          {
            "@type": "Question",
            name: "What educational and community programs are available at Sierra Fish & Pets, Renton, WA?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We offer store tours, loyalty programs, educational care guides, blog resources, and community adoption events.",
            },
          },
          {
            "@type": "Question",
            name: "What are your store hours throughout the week?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Our store hours are Monday through Friday 11:00 AM \u2013 7:00 PM, Saturday 11:00 AM \u2013 7:00 PM, and Sunday 11:00 AM \u2013 5:00 PM.",
            },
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
      <FaqClient />
    </>
  );
}

