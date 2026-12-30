import React from "react";
import type { Metadata } from "next";
import { buildInnerPageSchema } from "@/lib/pageSchema";

export const metadata: Metadata = {
  title: "Shipping, Delivery & In-Store Pickup | Sierra Fish & Pets",
  description:
    "Learn about local delivery, standard shipping, and convenient in-store pickup options at Sierra Fish & Pets in Renton, WA.",
  alternates: {
    canonical: "https://www.sierrafishandpets.com/shipping",
  },
};

export default function ShippingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.sierrafishandpets.com/shipping#webpage",
        url: "https://www.sierrafishandpets.com/shipping",
        name: "Shipping, Delivery & In-Store Pickup | Sierra Fish & Pets",
        description:
          "Learn about local delivery, standard shipping, and convenient in-store pickup options at Sierra Fish & Pets in Renton, WA.",
        about: [
          {
            "@type": "Service",
            name: "Standard & Freight Shipping",
            description:
              "Calculated freight rates at checkout based on package weight and destination zone for prompt nationwide dispatch.",
          },
          {
            "@type": "Service",
            name: "In-Store Pickup",
            description:
              "Free local store pickup available at the Renton, WA store location for eligible pet and aquatic items.",
          },
          {
            "@type": "Service",
            name: "Direct Drop-Ship",
            description:
              "Specialty or heavy items shipped directly from the manufacturer with complimentary freight coverage.",
          },
          {
            "@type": "Service",
            name: "Customer Return Freight",
            description:
              "Return shipping and freight fees handled according to store policies with outbound shipping deductions on returns.",
          },
        ],
        abstract:
          "The Sierra Fish & Pets shipping and delivery page outlines nationwide standard ground shipping, freight calculations, direct drop-ship options, and complimentary in-store pickup services at the Renton, Washington location. Customers can review processing timelines, carrier dispatch details, and return freight policies for online and in-store purchases.",
        keywords: [
          "Shipping & Delivery Info",
          "Standard & Freight Shipping",
          "In-Store Pickup",
          "Customer Return Freight",
          "Direct Drop-Ship",
          "Renton, WA",
          "UPS",
          "FedEx",
          "USPS",
        ],
        mentions: [
          { "@type": "Organization", name: "Sierra Fish & Pets" },
          { "@type": "Organization", name: "UPS" },
          { "@type": "Organization", name: "FedEx" },
          { "@type": "Organization", name: "USPS" },
          { "@type": "Service", name: "Standard & Freight Shipping" },
          { "@type": "Service", name: "In-Store Pickup" },
          { "@type": "Service", name: "Customer Return Freight" },
          { "@type": "Service", name: "Direct Drop-Ship" },
          { "@type": "DefinedTerm", name: "Standard Ground Shipping" },
          { "@type": "DefinedTerm", name: "Holiday Store Hours" },
          { "@type": "DefinedTerm", name: "Return Policy Notice" },
          { "@type": "City", name: "Renton" },
          { "@type": "State", name: "WA" },
          { "@type": "AdministrativeArea", name: "United States" },
          { "@type": "DefinedTerm", name: "Checkout Freight Calculation" },
          { "@type": "DefinedTerm", name: "Carrier Dispatch" },
          { "@type": "DefinedTerm", name: "Fast & Reliable Dispatch" },
          { "@type": "DefinedTerm", name: "Online Checkout System" },
          { "@type": "DefinedTerm", name: "Manufacturer Drop-Ship Network" },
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
        breadcrumb: { "@id": "https://www.sierrafishandpets.com/shipping#breadcrumb" },
        mainEntity: { "@id": "https://www.sierrafishandpets.com/shipping#service" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.sierrafishandpets.com/shipping#breadcrumb",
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
            name: "Shipping & Delivery Info",
            item: "https://www.sierrafishandpets.com/shipping",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://www.sierrafishandpets.com/shipping#service",
        name: "Shipping, Delivery & In-Store Pickup",
        description:
          "Nationwide standard ground shipping, freight calculations, direct drop-ship fulfillment, and free local store pickup at Sierra Fish & Pets.",
        serviceType: "Pet Supplies Shipping and Delivery",
        provider: { "@id": "https://www.sierrafishandpets.com/#localbusiness" },
        areaServed: {
          "@type": "AdministrativeArea",
          name: "United States",
        },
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
