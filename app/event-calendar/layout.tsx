import type { Metadata } from "next";
import { buildInnerPageSchema } from "@/lib/pageSchema";

export const metadata: Metadata = {
  title: "Events Calendar | Sierra Fish & Pets",
  description:
    "Explore upcoming pet events, adoption fairs, educational workshops, and in-store activities at Sierra Fish & Pets in Renton, WA.",
  alternates: {
    canonical: "https://www.sierrafishandpets.com/event-calendar",
  },
};

export default function EventCalendarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = buildInnerPageSchema({
    url: "https://www.sierrafishandpets.com/event-calendar",
    name: "Events Calendar | Sierra Fish & Pets",
    description:
      "Explore upcoming pet events, adoption fairs, educational workshops, and in-store activities at Sierra Fish & Pets in Renton, WA.",
    pageType: ["WebPage", "CollectionPage"],
    breadcrumbs: [
      { name: "Home", item: "https://www.sierrafishandpets.com" },
      { name: "Event Calendar", item: "https://www.sierrafishandpets.com/event-calendar" },
    ],
    abstract:
      "Monthly community event calendar for Sierra Fish & Pets in Renton, WA featuring dog adoption weekends, seasonal sales, Fish of the Month spotlights, and educational pet workshops.",
    keywords: [
      "Sierra Fish & Pets events",
      "Renton pet events calendar",
      "dog adoption events Renton WA",
      "aquarium workshops",
      "in-store pet activities",
    ],
    about: [
      {
        "@type": "Thing",
        name: "Community Pet Events & Adoption Calendar",
        description:
          "Scheduled adoption fairs, seasonal promotions, and aquarist community events hosted at Sierra Fish & Pets in Renton, WA.",
      },
    ],
    definedTerms: [
      "Community Event Calendar",
      "Monthly Dog Adoption Weekend",
      "Educational Pet Workshops",
      "Fish of the Month Club",
      "In-Store Seasonal Events",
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
