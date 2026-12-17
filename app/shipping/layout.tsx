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
  const jsonLd = buildInnerPageSchema({
    url: "https://www.sierrafishandpets.com/shipping",
    name: "Shipping, Delivery & In-Store Pickup | Sierra Fish & Pets",
    description:
      "Learn about local delivery, standard shipping, and convenient in-store pickup options at Sierra Fish & Pets in Renton, WA.",
    pageType: "WebPage",
    breadcrumbs: [
      { name: "Home", item: "https://www.sierrafishandpets.com" },
      { name: "Shipping & Delivery", item: "https://www.sierrafishandpets.com/shipping" },
    ],
    abstract:
      "Shipping, local delivery, manufacturer free shipping, and in-store pickup guidelines for online pet supply orders from Sierra Fish & Pets in Renton, WA.",
    keywords: [
      "Sierra Fish & Pets shipping",
      "Renton pet supply delivery",
      "in-store pickup pet store",
      "pet food delivery Renton WA",
      "aquarium supply shipping",
    ],
    about: [
      {
        "@type": "Thing",
        name: "Shipping, Delivery & In-Store Pickup",
        description:
          "Order fulfillment, local Renton pickup, and parcel shipping policies for pet supplies and dry goods.",
      },
    ],
    definedTerms: [
      "In-Store Pickup",
      "Local Pet Supply Delivery",
      "Manufacturer Free Shipping",
      "Order Fulfillment Timeline",
      "Dry Goods Shipping",
    ],
  });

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
