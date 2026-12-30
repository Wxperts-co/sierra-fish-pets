import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Paintbrush,
  Droplets,
  Sparkles,
  Fish,
  Scissors,
  Store,
  HeartHandshake,
  Wrench,
} from "lucide-react";
import servicesData from "@/data/services.json";
import AeoDirectAnswerSnippet from "@/components/common/AeoDirectAnswerSnippet";
import {
  CANONICAL_ORG_ID,
  REGIONAL_AREA_SERVED,
} from "@/lib/organizationSchema";
import { buildInnerPageSchema } from "@/lib/pageSchema";
import DynamicSemanticAccordion from "@/components/common/DynamicSemanticAccordion";

export const metadata: Metadata = {
  title: "Professional Pet & Aquarium Services | Sierra Fish & Pets",
  description:
    "Expert pet & aquarium services in Renton, WA: custom aquarium design, setup, water testing, pet nail trims & adoption events at Sierra Fish & Pets.",
  keywords: [
    "aquarium services renton wa",
    "custom aquarium design and installation renton",
    "aquarium water testing renton",
    "pet nail trim renton wa",
    "pet adoption events renton",
    "sierra fish and pets services",
    "aquarium maintenance services renton",
  ],
  alternates: {
    canonical: "https://www.sierrafishandpets.com/services",
  },
  openGraph: {
    title: "Professional Pet & Aquarium Services | Sierra Fish & Pets",
    description:
      "Expert pet & aquarium services in Renton, WA: custom aquarium design, setup, water testing, pet nail trims & adoption events at Sierra Fish & Pets.",
    url: "https://www.sierrafishandpets.com/services",
    siteName: "Sierra Fish & Pets",
    images: [
      {
        url: "https://www.sierrafishandpets.com/images/banner/shophero3.png",
        width: 1200,
        height: 630,
        alt: "Professional Pet & Aquarium Services - Sierra Fish & Pets",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Professional Pet & Aquarium Services | Sierra Fish & Pets",
    description:
      "Expert pet & aquarium services in Renton, WA: custom aquarium design, setup, water testing, pet nail trims & adoption events at Sierra Fish & Pets.",
    images: ["https://www.sierrafishandpets.com/images/banner/shophero3.png"],
  },
};

// ─── Interfaces ──────────────────────────────────────────────────────────────
interface ServiceItem {
  id: string;
  name: string;
  slug: string;
  category: string;
  shortDescription: string;
  description: string;
  image: string;
  price: string;
  features: string[];
}

const CATEGORY_MAP: Record<string, { parent: string; icon: React.ReactNode }> = {
  "about-aqua-jet-water-cleaning-system": {
    parent: "aquarium",
    icon: <Droplets className="w-5 h-5 text-[#005AA9]" />,
  },
  "aquarium-consulting-design": {
    parent: "aquarium",
    icon: <Sparkles className="w-5 h-5 text-[#005AA9]" />,
  },
  "custom-aquariums": {
    parent: "aquarium",
    icon: <Paintbrush className="w-5 h-5 text-[#005AA9]" />,
  },
  "aquarium-installation": {
    parent: "aquarium",
    icon: <Wrench className="w-5 h-5 text-[#005AA9]" />,
  },
  "aquarium-water-testing": {
    parent: "in-store",
    icon: <Droplets className="w-5 h-5 text-[#005AA9]" />,
  },
  "fish-of-month-club": {
    parent: "in-store",
    icon: <Fish className="w-5 h-5 text-[#005AA9]" />,
  },
  "pet-nail-wing-trims": {
    parent: "in-store",
    icon: <Scissors className="w-5 h-5 text-[#005AA9]" />,
  },
  "store-tours": {
    parent: "in-store",
    icon: <Store className="w-5 h-5 text-[#005AA9]" />,
  },
  "dog-adoption-events": {
    parent: "dog-adoption",
    icon: <HeartHandshake className="w-5 h-5 text-[#005AA9]" />,
  },
};

const SERVICE_GROUPS = [
  {
    title: "Aquarium Services",
    description: "Bespoke consultations, custom designs, water cleaning systems, and professional installations.",
    slug: "aquarium",
    slugs: [
      "about-aqua-jet-water-cleaning-system",
      "aquarium-consulting-design",
      "custom-aquariums",
      "aquarium-installation",
    ],
  },
  {
    title: "In-Store Services",
    description: "Water quality testing, monthly membership programs, store tours, and quick grooming trims.",
    slug: "in-store",
    slugs: [
      "aquarium-water-testing",
      "fish-of-month-club",
      "pet-nail-wing-trims",
      "store-tours",
    ],
  },
  {
    title: "Dog Adoption Events",
    description: "Meet adoptable dogs from our partner rescue groups and find your new family member.",
    slug: "dog-adoption",
    slugs: ["dog-adoption-events"],
  },
];

export default function ServicesPage() {
  const services = servicesData as ServiceItem[];

  const servicesStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.sierrafishandpets.com/services#webpage",
        url: "https://www.sierrafishandpets.com/services",
        name: "Professional Pet & Aquarium Services | Sierra Fish & Pets",
        description:
          "Expert pet & aquarium services in Renton, WA: custom aquarium design, setup, water testing, pet nail trims & adoption events at Sierra Fish & Pets.",
        about: [
          {
            "@type": "Service",
            name: "Aquarium Consulting & Design",
            description:
              "Bespoke consultations, custom designs, and livestock compatibility planning for homes and businesses starting at $500.",
          },
          {
            "@type": "Service",
            name: "Custom Aquarium Build",
            description:
              "Custom glass and acrylic aquariums built to any size and specification with matching custom cabinet options starting at $200.",
          },
          {
            "@type": "Service",
            name: "Aquarium Installation",
            description:
              "Full-service aquarium delivery, assembly, full aquascape setup, and tank cycling at your home or business.",
          },
          {
            "@type": "Service",
            name: "Aqua Jet Water Cleaning System",
            description:
              "Effortless faucet-connected aquarium water changing and gravel cleaning system featuring direct faucet connection starting at $150.",
          },
          {
            "@type": "Service",
            name: "Free Aquarium Water Testing & Analysis",
            description:
              "Expert in-store liquid water testing and analysis for pH, ammonia, nitrite, nitrate, GH/KH, and salinity.",
          },
          {
            "@type": "Service",
            name: "Pet Nail & Wing Trims",
            description:
              "Professional nail trims for birds and small pets, and gentle wing trims for birds scheduled every Monday and Tuesday.",
          },
        ],
        abstract:
          "Sierra Fish & Pets provides professional aquatic and pet services across the Pacific Northwest, including custom aquarium design, glass and acrylic builds, installation, and free liquid water testing. Additional in-store offerings feature the Aqua Jet water cleaning system, pet nail and wing trims, the Fish of the Month Club, store tours, and hosted dog adoption events.",
        keywords: [
          "Professional Pet & Aquarium Services",
          "Aquarium Consulting & Design",
          "Custom Aquarium Build",
          "Aquarium Installation",
          "Aqua Jet Water Cleaning System",
          "Free Aquarium Water Testing & Analysis",
          "Fish of the Month Club",
          "Pet Nail & Wing Trims",
          "Store Tour & Loyalty Program",
          "Dog Adoption Events",
          "Renton",
          "Washington",
          "Pacific Northwest",
        ],
        mentions: [
          { "@type": "Organization", name: "Sierra Fish & Pets" },
          { "@type": "Service", name: "Aquarium Services" },
          { "@type": "Service", name: "Aquarium Consulting & Design" },
          { "@type": "Service", name: "Aquarium Philosophy" },
          { "@type": "Service", name: "Aquarium Installation" },
          { "@type": "Service", name: "Aqua Jet Water Cleaning System" },
          { "@type": "Service", name: "In-Store Services" },
          { "@type": "Service", name: "Aquarium Water Testing" },
          { "@type": "Service", name: "Fish of the Month Club" },
          { "@type": "Service", name: "Pet Nails and Wing Trim" },
          { "@type": "Service", name: "Store Tour & Loyalty Program" },
          { "@type": "Service", name: "Dog Adoption Events" },
          { "@type": "Service", name: "Special Order Animals" },
          { "@type": "DefinedTerm", name: "Dog Brands" },
          { "@type": "DefinedTerm", name: "Cat Brands" },
          { "@type": "DefinedTerm", name: "Aquatic Brands" },
          { "@type": "DefinedTerm", name: "Reptile Brands" },
          { "@type": "DefinedTerm", name: "Bird Arrivals" },
          { "@type": "DefinedTerm", name: "Freshwater Arrivals" },
          { "@type": "DefinedTerm", name: "Saltwater Arrivals" },
          { "@type": "DefinedTerm", name: "Reptile Arrivals" },
          { "@type": "DefinedTerm", name: "Small Animal Arrivals" },
          { "@type": "DefinedTerm", name: "Cat Arrivals" },
          { "@type": "DefinedTerm", name: "Dog Care Guides" },
          { "@type": "DefinedTerm", name: "Puppy Care Basics" },
          { "@type": "DefinedTerm", name: "Dog Nutrition Guide" },
          { "@type": "DefinedTerm", name: "Dog Training Essentials" },
          { "@type": "DefinedTerm", name: "Dog Vaccination Schedule" },
          { "@type": "DefinedTerm", name: "Cat Care Guides" },
          { "@type": "DefinedTerm", name: "Cat Care Litter Train Kitten" },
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
          { "@type": "DefinedTerm", name: "Gift cards" },
          { "@type": "DefinedTerm", name: "Coupons" },
          { "@type": "DefinedTerm", name: "Flyers" },
          { "@type": "DefinedTerm", name: "Customer Stories" },
          { "@type": "DefinedTerm", name: "Custom Aquarium Builds, Water Testing & Pet Services" },
          { "@type": "DefinedTerm", name: "Glass and acrylic builds" },
          { "@type": "DefinedTerm", name: "Matching custom cabinet options" },
          { "@type": "DefinedTerm", name: "Lab-grade liquid water testing" },
          { "@type": "DefinedTerm", name: "Ammonia, Nitrite, Nitrate & pH analysis" },
          { "@type": "DefinedTerm", name: "GH & KH hardness tracking" },
          { "@type": "DefinedTerm", name: "Official club punchcard" },
          { "@type": "DefinedTerm", name: "Nail trims for birds & small animals" },
          { "@type": "DefinedTerm", name: "Safe & gentle bird wing trimming" },
          { "@type": "DefinedTerm", name: "Meet & interact with mammals, reptiles, birds & fish" },
          { "@type": "DefinedTerm", name: "Learn responsible pet ownership & care routines" },
          { "@type": "DefinedTerm", name: "Rescue agency" },
          { "@type": "DefinedTerm", name: "Partner rescue organizations" },
          { "@type": "Organization", name: "Instagram" },
          { "@type": "Organization", name: "Facebook" },
          { "@type": "Organization", name: "YouTube" },
          { "@type": "Organization", name: "Yelp" },
          { "@type": "City", name: "Renton" },
          { "@type": "State", name: "WA" },
          { "@type": "AdministrativeArea", name: "Pacific Northwest" },
          { "@type": "City", name: "Kent" },
          { "@type": "City", name: "Tukwila" },
          { "@type": "City", name: "SeaTac" },
          { "@type": "City", name: "Covington" },
          { "@type": "City", name: "Newcastle" },
          { "@type": "City", name: "Bellevue" },
          { "@type": "City", name: "Seattle" },
          { "@type": "City", name: "Des Moines" },
          { "@type": "City", name: "Maple Valley" },
          { "@type": "DefinedTerm", name: "GH/KH" },
          { "@type": "DefinedTerm", name: "salinity" },
          { "@type": "DefinedTerm", name: "Direct faucet connection" },
          { "@type": "DefinedTerm", name: "Gravel vacuum & waste extractor" },
          { "@type": "DefinedTerm", name: "Faucet-connected aquarium water changing and cleaning system" },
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
        breadcrumb: { "@id": "https://www.sierrafishandpets.com/services#breadcrumb" },
        mainEntity: { "@id": "https://www.sierrafishandpets.com/services#service" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.sierrafishandpets.com/services#breadcrumb",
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
            name: "Services",
            item: "https://www.sierrafishandpets.com/services",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://www.sierrafishandpets.com/services#service",
        name: "Professional Pet & Aquarium Services",
        description:
          "Sierra Fish & Pets provides professional aquatic and pet services across the Pacific Northwest, including custom aquarium design, custom glass and acrylic builds, installation, and free liquid water testing. Additional in-store offerings feature pet nail trims, store tours, and hosted dog adoption events.",
        serviceType: "Pet and Aquarium Services",
        provider: { "@id": "https://www.sierrafishandpets.com/#localbusiness" },
        areaServed: [
          { "@type": "City", name: "Kent" },
          { "@type": "City", name: "Tukwila" },
          { "@type": "City", name: "SeaTac" },
          { "@type": "City", name: "Covington" },
          { "@type": "City", name: "Newcastle" },
          { "@type": "City", name: "Bellevue" },
          { "@type": "City", name: "Seattle" },
          { "@type": "City", name: "Des Moines" },
          { "@type": "City", name: "Maple Valley" },
          { "@type": "AdministrativeArea", name: "Pacific Northwest" },
        ],
      },
    ],
  };

  return (
    <main className="relative text-slate-800 min-h-screen overflow-x-hidden bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesStructuredData) }}
      />
      {/* ─── HERO HEADER SECTION ─── */}
      <section className="relative overflow-hidden w-full h-[200px] sm:h-[260px] md:h-[420px] [clip-path:inset(0)]">
        {/* Image — clipped to banner bounds */}
        <div className="absolute md:fixed inset-x-0 top-0 w-full h-[200px] sm:h-[260px] md:h-[420px] pointer-events-none overflow-hidden z-0">
          {/* Mobile image */}
          <Image
            src="/images/banner/shophero5.png"
            alt="Services banner"
            fill
            priority
            className="object-cover object-[center_60%] block md:hidden"
            sizes="100vw"
          />
          {/* Desktop image */}
          <Image
            src="/images/banner/shophero3.png"
            alt="Services banner"
            fill
            priority
            className="object-cover object-[center_40%] hidden md:block"
            sizes="100vw"
          />
        </div>

        {/* Mobile overlay */}
        <div className="absolute inset-0 z-[2] block md:hidden bg-[linear-gradient(to_bottom,rgba(0,30,70,0.62)_0%,rgba(0,30,70,0.35)_60%,rgba(0,30,70,0.10)_100%)]" />

        {/* Centered text block */}
        <div className="absolute inset-x-0 top-0 z-[3] flex h-full flex-col items-center justify-center px-4 text-center">
          <div className="flex flex-col items-center justify-center max-w-3xl">
            <span className="mb-4 text-[clamp(2rem,4.5vw,3rem)] font-black leading-[1.05] tracking-[-0.03em] text-white drop-shadow-md md:bg-[linear-gradient(135deg,#003B73_0%,#005EA8_40%,#0077C8_75%,#1E8FD2_100%)] md:bg-clip-text md:text-transparent md:drop-shadow-none">
              Our Services
            </span>

            {/* Breadcrumb */}
            <nav
              aria-label="breadcrumb"
              className="flex flex-wrap items-center justify-center gap-0.5 text-sm font-medium text-white drop-shadow-md md:text-slate-500 md:drop-shadow-none"
            >
              <span className="flex items-center gap-0.5">
                <Link
                  href="/"
                  className="text-white md:text-slate-500 transition-colors duration-150 hover:text-teal-600 hover:underline"
                >
                  Home
                </Link>
                <span className="px-0.5 text-white/90 md:text-slate-400"> › </span>
              </span>
              <span className="flex items-center gap-0.5">
                <span className="font-bold text-[#0d1b2a] md:text-[#0d1b2a] text-white">Services</span>
              </span>
            </nav>
          </div>
        </div>
      </section>

      <AeoDirectAnswerSnippet pageKey="services" />

      {/* ── Intro Section ── */}
      <section className="container mx-auto px-6 max-w-5xl pt-10 pb-4 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-[#edf6fc] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#005AA9] mb-4 shadow-2xs">
          <span>Expert Pet &amp; Aquatic Care</span>
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-3">
          Professional Services Tailored to Your Pets
        </h1>
        <p className="text-sm md:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          From custom aquarium design and water chemistry diagnostics to pet nail trimming and adoption events—we bring decades of trusted Pacific Northwest expertise to every service.
        </p>
      </section>

      {/* ── Services Grouping Section (Light Theme + Rich Bluish Cards) ── */}
      <section className="py-8 md:pt-12">
        <div className="container mx-auto px-6 max-w-6xl">
          {SERVICE_GROUPS.map((group, groupIdx) => {
            const groupServices = services.filter((s) => group.slugs.includes(s.slug));

            return (
              <div
                key={group.slug}
                className={`mb-14 md:mb-20 ${groupIdx > 0 ? "pt-12 border-t border-blue-100" : ""}`}
              >
                <div className="max-w-2xl mb-8">
                  <h2 className="text-2xl md:text-3xl font-black tracking-tight mb-2 text-[#002244]">
                    {group.title}
                  </h2>
                  <p className="text-sm md:text-base text-slate-600 font-normal">
                    {group.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {groupServices.map((service) => {
                    const mapping = CATEGORY_MAP[service.slug];
                    const detailUrl =
                      service.slug === "about-aqua-jet-water-cleaning-system"
                        ? "/about-aqua-jet-water-cleaning-system"
                        : `/services/${mapping?.parent || "consulting"}/${service.slug}`;

                    return (
                      <div
                        key={service.id}
                        className="flex flex-col justify-between rounded-2xl border-2 border-[#b9def8] bg-gradient-to-br from-[#ebf5fc] via-[#f4f9fd] to-[#e4f2fb] p-4 sm:p-5 shadow-sm hover:shadow-md hover:border-[#005AA9] transition-all duration-300 hover:-translate-y-1 group"
                      >
                        <div>
                          {/* Service Header Info */}
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#b9def8] shadow-xs group-hover:scale-105 transition-transform">
                              {mapping?.icon || <ShieldCheck className="w-4.5 h-4.5 text-[#005AA9]" />}
                            </div>
                            <span className="text-[10.5px] font-bold text-[#005AA9] bg-white border border-[#b9def8] px-2.5 py-0.5 rounded-full shadow-2xs">
                              {service.price}
                            </span>
                          </div>

                          <h3 className="font-extrabold text-base sm:text-lg text-[#002244] mb-1.5 tracking-tight group-hover:text-[#005AA9] transition-colors">
                            {service.name}
                          </h3>

                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3.5">
                            {service.shortDescription}
                          </p>

                          {/* Features list snapshot */}
                          <ul className="flex flex-col gap-1.5 mb-4">
                            {service.features.slice(0, 3).map((feat, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#005AA9] shrink-0 mt-0.5" />
                                <span className="text-xs font-medium text-slate-700 leading-normal line-clamp-1">
                                  {feat}
                                </span>
                              </li>
                            ))}
                            {service.features.length > 3 && (
                              <li className="text-[11px] font-bold text-[#005AA9] pl-5">
                                + {service.features.length - 3} more key features
                              </li>
                            )}
                          </ul>
                        </div>

                        <div>
                          <Link
                            href={detailUrl}
                            className="w-full inline-flex items-center justify-center gap-1.5 bg-[#005AA9] hover:bg-[#004785] text-white px-4 py-2 rounded-xl text-xs sm:text-sm font-bold shadow-md shadow-blue-900/10 transition-all duration-200 group-hover:shadow-lg active:scale-98 cursor-pointer"
                          >
                            <span>Learn Details</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <DynamicSemanticAccordion pageKey="services" />
    </main>
  );
}
