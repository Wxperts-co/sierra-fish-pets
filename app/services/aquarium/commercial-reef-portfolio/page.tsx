import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  Droplets,
  Wrench,
  CalendarClock,
  ArrowRight,
  CheckCircle2,
  Fish,
  Layers,
  MapPin,
} from "lucide-react";
import {
  CANONICAL_ORG_ID,
  REGIONAL_AREA_SERVED,
} from "@/lib/organizationSchema";
import { buildInnerPageSchema } from "@/lib/pageSchema";

export const metadata: Metadata = {
  title:
    "Saltwater, Reef & Commercial Aquarium Portfolio | Bellevue, Seattle & Renton | Sierra Fish & Pets",
  description:
    "Explore custom glass and acrylic saltwater, reef, and commercial office aquarium installation specifications by Sierra Fish & Pets across Bellevue, Seattle, and Renton, WA.",
  keywords: [
    "commercial aquarium installation bellevue",
    "custom reef aquarium seattle",
    "office aquarium maintenance renton",
    "custom acrylic aquarium pacific northwest",
    "saltwater reef tank design wa",
  ],
  alternates: {
    canonical:
      "https://www.sierrafishandpets.com/services/aquarium/commercial-reef-portfolio",
  },
  openGraph: {
    title:
      "Saltwater, Reef & Commercial Aquarium Portfolio | Sierra Fish & Pets",
    description:
      "Custom glass and acrylic saltwater, reef, and commercial aquarium specifications for Bellevue, Seattle, and Renton offices.",
    url: "https://www.sierrafishandpets.com/services/aquarium/commercial-reef-portfolio",
    siteName: "Sierra Fish & Pets",
    images: ["https://www.sierrafishandpets.com/images/banner/service.png"],
  },
};

const PORTFOLIO_SPECS = [
  {
    id: "bellevue-office-reef",
    city: "Bellevue, WA",
    environment: "Corporate Lobby & Executive Suite",
    title: "300-Gallon Low-Iron Glass Mixed Reef System",
    gallonage: "300 Gallons (96\" × 24\" × 30\" Rimless / Euro-Braced Glass)",
    filtration:
      "Custom 75-gallon baffled sump, DC protein skimmer, dual-stage UV sterilizer, titanium inline heater/chiller loop, automated 2-part dosing & ATO reservoir.",
    livestock:
      "Reef-safe marine community: Yellow & Kole Tangs, Ocellaris Clownfish pairs, Chromis shoals, LPS & soft corals (Torch, Hammer, Toadstool Leather, Zoanthids).",
    maintenance:
      "Bi-weekly 20% RO/DI water changes, ICP/alkalinity/calcium/magnesium testing, protein skimmer & sock service, and glass/rockwork detailing.",
  },
  {
    id: "seattle-medical-acrylic",
    city: "Seattle, WA",
    environment: "Medical & Dental Reception Waiting Area",
    title: "220-Gallon Custom Acrylic Peninsula Marine Habitat",
    gallonage: "220 Gallons (72\" × 24\" × 30\" Cell-Cast Acrylic)",
    filtration:
      "Cabinet-integrated wet/dry & refugium sump, silent Herbie overflow plumbing, mechanical roller-mat filter, ozone-ready protein skimmer, and battery-backed return pump.",
    livestock:
      "Vibrant FOWLR (Fish-Only-With-Live-Rock) & hardy coral profile: Flame Angelfish, Royal Gramma, Foxface Lo, Banggai Cardinals, and Cleaner Shrimp.",
    maintenance:
      "Bi-weekly scheduled technician visits covering salinity calibration, nitrate/phosphate balancing, filter media replacement, and automated feeder verification.",
  },
  {
    id: "renton-commercial-freshwater",
    city: "Renton, WA",
    environment: "Commercial Office & Hospitality Atrium",
    title: "180-Gallon Custom Planted & Tropical Display Aquarium",
    gallonage: "180 Gallons (72\" × 24\" × 24\" Starphire Glass)",
    filtration:
      "Dual high-capacity canister & inline UV filtration, pressurized CO2 injection with pH controller, and programmable full-spectrum planted LED lighting.",
    livestock:
      "Aquascaped driftwood & stone layout with Rummy-Nose Tetras, Discus or Angelfish centerpieces, Corydoras, and Amano Shrimp.",
    maintenance:
      "Monthly or bi-weekly trim & aquascape maintenance, substrate vacuuming with Aqua Jet system, CO2 cylinder checks, and water chemistry logs.",
  },
];

export default function CommercialReefPortfolioPage() {
  const structuredData = buildInnerPageSchema({
    url: "https://www.sierrafishandpets.com/services/aquarium/commercial-reef-portfolio",
    name: "Saltwater, Reef & Commercial Aquarium Portfolio | Sierra Fish & Pets",
    description:
      "Turnkey custom glass and acrylic saltwater, reef, and commercial office aquarium design, installation, and maintenance across Bellevue, Seattle, and Renton, WA.",
    breadcrumbs: [
      { name: "Home", item: "https://www.sierrafishandpets.com" },
      { name: "Services", item: "https://www.sierrafishandpets.com/services" },
      {
        name: "Commercial & Reef Portfolio",
        item: "https://www.sierrafishandpets.com/services/aquarium/commercial-reef-portfolio",
      },
    ],
    abstract:
      "Commercial and residential saltwater, reef, and planted display aquarium build specifications engineered by Sierra Fish & Pets for Bellevue, Seattle, and Renton offices and clinics.",
    keywords: [
      "commercial aquarium installation bellevue",
      "custom reef aquarium seattle",
      "office aquarium maintenance renton",
      "custom acrylic aquarium",
      "saltwater reef tank design",
    ],
    about: PORTFOLIO_SPECS.map((spec) => ({
      "@type": "Service",
      name: `${spec.title} (${spec.city})`,
      description: `${spec.gallonage} — ${spec.filtration}`,
    })),
    definedTerms: [
      "Low-Iron Starphire Glass",
      "Cell-Cast Acrylic Aquarium",
      "Mixed Reef Ecosystem",
      "FOWLR Marine Habitat",
      "Protein Skimmer & Sump Filtration",
      "Bi-Weekly Aquarium Maintenance",
    ],
    extraGraphNodes: [
      {
        "@type": "Service",
        "@id":
          "https://www.sierrafishandpets.com/services/aquarium/commercial-reef-portfolio#service",
        name: "Commercial & Custom Saltwater Reef Aquarium Installation",
        serviceType: "Custom Saltwater, Reef & Commercial Aquarium Design",
        description:
          "Turnkey custom glass and acrylic saltwater, reef, and commercial aquarium design, installation, and ongoing maintenance across Bellevue, Seattle, and Renton, WA.",
        provider: { "@id": CANONICAL_ORG_ID },
        areaServed: REGIONAL_AREA_SERVED,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Commercial & Reef Aquarium Build Tiers",
          itemListElement: PORTFOLIO_SPECS.map((spec) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: `${spec.title} (${spec.city})`,
              description: `${spec.gallonage} — ${spec.filtration}`,
            },
          })),
        },
      },
    ],
  });

  return (
    <main className="min-h-screen bg-slate-950 text-white pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 bg-gradient-to-b from-[#002244] via-slate-900 to-slate-950 border-b border-slate-800">
        <div className="container mx-auto max-w-6xl space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-widest">
            <Building2 className="w-4 h-4" />
            Eastside &amp; Puget Sound Commercial Portfolio
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white max-w-4xl leading-tight">
            Saltwater, Reef &amp; Commercial Aquarium Installations
          </h1>
          <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed">
            Serving offices, clinics, hospitality venues, and luxury residences across{" "}
            <strong className="text-white">Bellevue, Seattle, and Renton</strong> since 1972.
            Explore our custom glass and acrylic build specifications, filtration engineering,
            livestock profiles, and scheduled maintenance programs.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 bg-[#007CFF] hover:bg-[#0066CC] text-white px-7 py-3.5 rounded-2xl font-bold text-sm shadow-lg transition-all"
            >
              <span>Request Commercial Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services/aquarium/aquarium-installation"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3.5 rounded-2xl font-bold text-sm border border-white/15 transition-all"
            >
              <span>Installation Process</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Portfolio Build Specifications */}
      <section className="container mx-auto px-6 max-w-6xl mt-16 space-y-10">
        <div className="space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">
            Regional System Specifications &amp; Maintenance Profiles
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl">
            Every custom installation is engineered around your architecture, structural load,
            noise tolerance, and desired aquatic ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {PORTFOLIO_SPECS.map((spec) => (
            <article
              key={spec.id}
              className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 md:p-8 shadow-xl space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300 mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{spec.city}</span>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-400">{spec.environment}</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-black text-white">
                    {spec.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-500/10 border border-blue-400/25 text-blue-200 text-xs font-bold shrink-0 w-fit">
                  <Layers className="w-4 h-4 text-cyan-300" />
                  Turnkey Design &amp; Service
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div className="space-y-2 bg-slate-950/60 rounded-2xl p-5 border border-slate-800/80">
                  <h4 className="font-bold text-cyan-300 flex items-center gap-2">
                    <Droplets className="w-4 h-4" />
                    Tank Gallonage &amp; Enclosure
                  </h4>
                  <p className="text-slate-300 leading-relaxed">{spec.gallonage}</p>
                </div>

                <div className="space-y-2 bg-slate-950/60 rounded-2xl p-5 border border-slate-800/80">
                  <h4 className="font-bold text-cyan-300 flex items-center gap-2">
                    <Wrench className="w-4 h-4" />
                    Filtration &amp; Life Support
                  </h4>
                  <p className="text-slate-300 leading-relaxed">{spec.filtration}</p>
                </div>

                <div className="space-y-2 bg-slate-950/60 rounded-2xl p-5 border border-slate-800/80">
                  <h4 className="font-bold text-cyan-300 flex items-center gap-2">
                    <Fish className="w-4 h-4" />
                    Livestock &amp; Coral Profile
                  </h4>
                  <p className="text-slate-300 leading-relaxed">{spec.livestock}</p>
                </div>

                <div className="space-y-2 bg-slate-950/60 rounded-2xl p-5 border border-slate-800/80">
                  <h4 className="font-bold text-cyan-300 flex items-center gap-2">
                    <CalendarClock className="w-4 h-4" />
                    Maintenance Schedule
                  </h4>
                  <p className="text-slate-300 leading-relaxed">{spec.maintenance}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Service Areas & CTA */}
        <div className="rounded-3xl bg-gradient-to-r from-[#003B73] to-[#005AA9] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 border border-blue-400/30">
          <div className="space-y-2 max-w-2xl">
            <h3 className="text-2xl font-black text-white">
              Planning a Custom Reef or Office Aquarium?
            </h3>
            <p className="text-blue-100 text-sm md:text-base leading-relaxed">
              Our Renton-based aquatic engineering team handles site visits, structural
              planning, plumbing, cycling, livestock stocking, and ongoing maintenance
              across Bellevue, Seattle, Mercer Island, Kent, and surrounding King County.
            </p>
            <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold text-cyan-200">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Custom Glass &amp; Acrylic
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Bi-Weekly &amp; Monthly Care
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Emergency Support
              </span>
            </div>
          </div>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 bg-white text-[#003B73] hover:bg-blue-50 px-7 py-4 rounded-2xl font-bold text-sm shadow-xl shrink-0 transition-all"
          >
            <span>Schedule On-Site Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
