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
  const jsonLd = buildInnerPageSchema({
    url: "https://www.sierrafishandpets.com/gift-cards",
    name: "Gift Cards: Digital & Physical | Sierra Fish & Pets Renton",
    description:
      "Purchase digital e-gift cards and physical gift cards powered by Factor4 for seamless in-store use at Sierra Fish & Pets in Renton, WA.",
    pageType: "WebPage",
    breadcrumbs: [
      { name: "Home", item: "https://www.sierrafishandpets.com" },
      { name: "Gift Cards", item: "https://www.sierrafishandpets.com/gift-cards" },
    ],
    abstract:
      "Digital e-gift cards and traditional physical gift cards for Sierra Fish & Pets in Renton, WA, processed through Factor4 for convenient in-store redemption on tropical fish, aquariums, pet food, and supplies.",
    keywords: [
      "pet gift cards Renton WA",
      "aquarium gift card",
      "Factor4 gift cards",
      "Sierra Fish & Pets gift cards",
      "pet supply gift voucher",
    ],
    about: [
      {
        "@type": "Service",
        name: "In-Store & Digital Gift Cards (Factor4)",
        description:
          "Physical and digital gift cards powered by Factor4 for in-store shopping at Sierra Fish & Pets in Renton, WA.",
      },
    ],
    definedTerms: [
      "Factor4 Gift Cards",
      "In-Store Gift Card Redemption",
      "Digital E-Gift Cards",
      "Physical Gift Cards",
      "Aquarium Gift Vouchers",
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
