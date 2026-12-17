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
  const structuredData = buildInnerPageSchema({
    url: "https://www.sierrafishandpets.com/contact-us",
    pageType: "ContactPage",
    name: "Contact Sierra Fish & Pets | Renton, WA Pet Store",
    description:
      "Visit or contact Sierra Fish & Pets at 601 S Grady Way, Suite M, Renton, WA 98057 for pet supplies, aquarium consulting, water testing, and special orders.",
    breadcrumbs: [
      { name: "Home", item: "https://www.sierrafishandpets.com" },
      { name: "Contact Us", item: "https://www.sierrafishandpets.com/contact-us" },
    ],
    abstract:
      "Contact details, store hours, directions, and inquiry form for Sierra Fish & Pets at 601 S Grady Way, Suite M, Renton, WA 98057.",
    keywords: [
      "contact sierra fish and pets",
      "pet store renton wa address",
      "pet store hours renton",
      "aquarium consulting contact",
    ],
    about: [
      {
        "@type": "Service",
        name: "Store Inquiries & Aquarium Consultations",
        description:
          "Customer support, livestock availability questions, and custom aquarium quote requests in Renton, WA.",
      },
    ],
    definedTerms: [
      "Store Hours",
      "601 S Grady Way Suite M",
      "Aquarium Consultation Inquiry",
      "In-Store Pickup",
    ],
  });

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
