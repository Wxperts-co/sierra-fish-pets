import React from "react";
import type { Metadata } from "next";
import { buildInnerPageSchema } from "@/lib/pageSchema";

export const metadata: Metadata = {
  title: "Gift Cards: Digital & Physical | Sierra Fish & Pets Renton",
  description:
    "Purchase digital e-gift cards and physical gift cards powered by Factor4 for seamless in-store use at Sierra Fish & Pets in Renton, WA.",
  keywords: [
    "pet gift cards renton wa",
    "aquarium gift card",
    "e gift card pet store",
    "traditional physical gift card",
    "sierra fish and pets gift cards",
    "pet supply gift voucher",
  ],
  alternates: {
    canonical: "https://www.sierrafishandpets.com/gift-cards",
  },
  openGraph: {
    title: "Gift Cards: Digital & Physical | Sierra Fish & Pets Renton",
    description:
      "Buy digital e-gift cards and traditional mail gift cards for pet lovers, fish hobbyists, and aquarium setups at Sierra Fish & Pets in Renton, WA.",
    url: "https://www.sierrafishandpets.com/gift-cards",
    siteName: "Sierra Fish & Pets",
    images: [
      {
        url: "https://www.sierrafishandpets.com/images/banner/shophero3.png",
        width: 1200,
        height: 630,
        alt: "Gift Cards - Sierra Fish & Pets",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gift Cards: Digital & Physical | Sierra Fish & Pets Renton",
    description:
      "Buy digital e-gift cards and traditional mail gift cards for pet lovers, fish hobbyists, and aquarium setups at Sierra Fish & Pets in Renton, WA.",
    images: ["https://www.sierrafishandpets.com/images/banner/shophero3.png"],
  },
};

export default function GiftCardsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://www.sierrafishandpets.com/gift-cards#webpage",
        url: "https://www.sierrafishandpets.com/gift-cards",
        name: "Sierra Fish & Pets Gift Cards - Sierra Fish & Pets",
        description:
          "Purchase an eGift Card or Traditional Gift card from Sierra Fish & Pets. Available in denominations from $10.00 to $500.00.",
        about: [
          {
            "@type": "Service",
            name: "eGift Card",
            description:
              "Digital gift card delivered in minutes, available in denominations from $10.00 to $500.00.",
          },
          {
            "@type": "Service",
            name: "Traditional Gift Card",
            description:
              "Physical gift card sent through the mail with flexible shipping options, available in denominations from $10.00 to $500.00.",
          },
        ],
        abstract:
          "The Sierra Fish & Pets gift cards page offers customers the option to purchase digital eGift Cards delivered in minutes or physical Traditional Gift Cards shipped by mail. Both card types are available in denominations ranging from $10.00 to $500.00.",
        keywords: [
          "Sierra Fish & Pets",
          "Gift Cards",
          "eGift Card",
          "Traditional Gift Card",
          "shopping cart",
        ],
        mentions: [
          { "@type": "Organization", name: "Sierra Fish & Pets" },
          { "@type": "Service", name: "eGift Card" },
          { "@type": "Service", name: "Traditional Gift Card" },
          { "@type": "DefinedTerm", name: "shopping_cart" },
          { "@type": "DefinedTerm", name: "My Cart" },
          { "@type": "DefinedTerm", name: "Check Balance" },
          { "@type": "DefinedTerm", name: "Terms & Privacy" },
          { "@type": "DefinedTerm", name: "Sitemap" },
          { "@type": "DefinedTerm", name: "Privacy Policy" },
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
        breadcrumb: { "@id": "https://www.sierrafishandpets.com/gift-cards#breadcrumb" },
        mainEntity: { "@id": "https://www.sierrafishandpets.com/gift-cards#productcatalog" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.sierrafishandpets.com/gift-cards#breadcrumb",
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
            name: "Gift Cards",
            item: "https://www.sierrafishandpets.com/gift-cards",
          },
        ],
      },
      {
        "@type": "OfferCatalog",
        "@id": "https://www.sierrafishandpets.com/gift-cards#productcatalog",
        name: "Sierra Fish & Pets Gift Cards",
        itemListElement: [
          {
            "@type": "Product",
            "@id": "https://www.sierrafishandpets.com/gift-cards#egift",
            name: "eGift Card",
            description:
              "Available in any denomination, choose the gift that fits the occasion. Our E-Gifts are delivered in minutes.",
            brand: { "@id": "https://www.sierrafishandpets.com/#localbusiness" },
            offers: {
              "@type": "AggregateOffer",
              priceCurrency: "USD",
              lowPrice: "10.00",
              highPrice: "500.00",
              offerCount: "2",
            },
          },
          {
            "@type": "Product",
            "@id": "https://www.sierrafishandpets.com/gift-cards#traditionalgift",
            name: "Traditional Gift Card",
            description:
              "Send a physical gift card through the mail. Flexible shipping options are available and can be shipped to you or the gift recipient.",
            brand: { "@id": "https://www.sierrafishandpets.com/#localbusiness" },
            offers: {
              "@type": "AggregateOffer",
              priceCurrency: "USD",
              lowPrice: "10.00",
              highPrice: "500.00",
              offerCount: "2",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
