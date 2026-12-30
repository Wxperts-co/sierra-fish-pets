import type { Metadata } from "next";
import ContactUsPageClient from "@/components/contact-us/ContactUsPageClient";
import { buildInnerPageSchema } from "@/lib/pageSchema";

export const metadata: Metadata = {
  title: "Pet Supplies near Renton, WA | Sierra Fish & Pets",
  description:
    "Sierra Fish and Pets near Renton, WA, offers dog, puppy, fish aquarium, accessories, and pet food supplies. Call now!",
  keywords: [
    "pet shop Renton, WA",
    "pet supplies Renton, WA",
    "pet supplies near Renton, WA",
    "fish aquarium Renton, WA",
    "puppy supplies Renton, WA",
    "aquarium accessories Renton, WA",
    "dog supplies Renton, WA",
    "pet food supplies Renton, WA",
    "pet food store Renton, WA",
  ],
  alternates: {
    canonical: "https://www.sierrafishandpets.com/contact-us",
  },
};

export default function ContactUsPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": "https://www.sierrafishandpets.com/contact-us#webpage",
        url: "https://www.sierrafishandpets.com/contact-us",
        name: "Pet Supplies near Renton, WA | Sierra Fish & Pets",
        description:
          "Sierra Fish and Pets near Renton, WA, offers dog, puppy, fish aquarium, accessories, and pet food supplies. Call now!",
        about: [
          {
            "@type": "Service",
            name: "Store Contact & Location Information",
            description:
              "Direct communication channels, physical address, and operating hours for Sierra Fish & Pets in Renton, WA.",
          },
          {
            "@type": "Service",
            name: "Customer Support & Inquiry Messaging",
            description:
              "Interactive inquiry form and support coordination for pet supply and aquatic life questions.",
          },
          {
            "@type": "AdministrativeArea",
            name: "Service Areas & Regional Coverage",
            description:
              "Surrounding Washington communities served including Renton, Kent, Tukwila, SeaTac, and surrounding areas.",
          },
          {
            "@type": "Store",
            name: "Pet & Aquatic Supply Retail",
            description:
              "Family-owned local pet store destination for aquatic life, dogs, cats, reptiles, birds, and small animals.",
          },
        ],
        abstract:
          "The Sierra Fish & Pets contact page provides visitors with complete store location details, direct telephone and email contacts, operating hours, holiday hours, and a direct messaging form. Located at 601 S Grady Way in Renton, WA, the business serves local pet owners and aquatic hobbyists across surrounding Washington municipalities.",
        keywords: [
          "Sierra Fish & Pets",
          "Contact Us",
          "Renton WA",
          "Pet Supplies",
          "Aquarium Services",
          "Store Hours",
          "Customer Support",
          "601 S Grady Way",
        ],
        mentions: [
          { "@type": "Organization", name: "Sierra Fish & Pets" },
          { "@type": "City", name: "Renton" },
          { "@type": "State", name: "WA" },
          { "@type": "City", name: "Kent" },
          { "@type": "City", name: "Tukwila" },
          { "@type": "City", name: "SeaTac" },
          { "@type": "City", name: "Covington" },
          { "@type": "City", name: "Newcastle" },
          { "@type": "City", name: "Bellevue" },
          { "@type": "City", name: "Seattle" },
          { "@type": "City", name: "Des Moines" },
          { "@type": "City", name: "Maple Valley" },
          { "@type": "Organization", name: "Instagram" },
          { "@type": "Organization", name: "Facebook" },
          { "@type": "Organization", name: "YouTube" },
          { "@type": "Organization", name: "Yelp" },
          { "@type": "Organization", name: "Visa" },
          { "@type": "Organization", name: "Mastercard" },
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
        breadcrumb: { "@id": "https://www.sierrafishandpets.com/contact-us#breadcrumb" },
        mainEntity: { "@id": "https://www.sierrafishandpets.com/#localbusiness" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.sierrafishandpets.com/contact-us#breadcrumb",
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
            name: "Contact Us",
            item: "https://www.sierrafishandpets.com/contact-us",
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
      <ContactUsPageClient />
    </>
  );
}
