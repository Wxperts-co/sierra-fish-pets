import type { Metadata } from "next";
import AdoptionHero from "@/components/dog-adoption/AdoptionHero";
import AdoptionProcess from "@/components/dog-adoption/AdoptionProcess";
import AdoptionGrid from "@/components/dog-adoption/AdoptionGrid";
import RescuePartnerSection from "@/components/dog-adoption/RescuePartnerSection";
import AeoDirectAnswerSnippet from "@/components/common/AeoDirectAnswerSnippet";
import { buildInnerPageSchema } from "@/lib/pageSchema";
import DynamicSemanticAccordion from "@/components/common/DynamicSemanticAccordion";

export const metadata: Metadata = {
  title: "Dog Adoption Events Renton WA | Sierra Fish & Pets",
  description:
    "Meet adoptable rescue dogs and puppies from local partner shelters at Sierra Fish & Pets adoption events in Renton, WA. Find your new family member!",
  keywords: [
    "Dog Adoption Events Renton WA",
    "rescue dog adoption",
    "puppy adoption pet store renton",
    "pet adoption day renton",
  ],
  alternates: {
    canonical: "https://www.sierrafishandpets.com/services/dog-adoption",
  },
};

export default function DogAdoptionPage() {
  const structuredData = buildInnerPageSchema({
    url: "https://www.sierrafishandpets.com/services/dog-adoption",
    name: "Dog Adoption Events | Sierra Fish & Pets Renton, WA",
    description:
      "Meet adoptable dogs and puppies in Renton, WA at Sierra Fish & Pets' community rescue adoption events with Ginger's Pet Rescue.",
    breadcrumbs: [
      { name: "Home", item: "https://www.sierrafishandpets.com" },
      { name: "Services", item: "https://www.sierrafishandpets.com/services" },
      {
        name: "Dog Adoption Events",
        item: "https://www.sierrafishandpets.com/services/dog-adoption",
      },
    ],
    abstract:
      "Sierra Fish & Pets partners with Ginger's Pet Rescue to host regular in-store dog adoption events in Renton, Washington, connecting rescue dogs with loving families.",
    keywords: [
      "dog adoption events renton wa",
      "rescue dog adoption",
      "gingers pet rescue",
      "adoptable dogs renton",
    ],
    about: [
      {
        "@type": "Service",
        name: "Community Dog Adoption Events",
        description:
          "In-store dog adoption days hosted with partner rescues in Renton, WA.",
      },
    ],
    definedTerms: [
      "Dog Adoption Events",
      "Ginger's Pet Rescue",
      "Astro Share the Love Adoption Reward",
      "Community Pet Adoption",
    ],
  });

  return (
    <main className="flex flex-col w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {/* Hero Section */}
      <AdoptionHero />

      <AeoDirectAnswerSnippet pageKey="/services/dog-adoption" />

      {/* Primary Rescue Partner: Ginger's Pet Rescue */}
      <section id="partner">
        <RescuePartnerSection />
      </section>

      {/* Process Section */}
      <section id="process">
        <AdoptionProcess />
      </section>

      {/* Available Dogs Grid */}
      <section id="dogs">
        <AdoptionGrid />
      </section>

      <DynamicSemanticAccordion pageKey="/services/dog-adoption" />
    </main>
  );
}