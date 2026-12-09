"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ExternalLink } from "lucide-react";
import ArrivalHero from "./ArrivalHero";
import ArrivalCategoryNav from "./ArrivalCategoryNav";
import ArrivalGrid from "./ArrivalGrid";
import ArrivalModal from "./ArrivalModal";
import { ArrivalPet } from "./ArrivalCard";
import AeoDirectAnswerSnippet from "@/components/common/AeoDirectAnswerSnippet";
import DynamicSemanticAccordion from "@/components/common/DynamicSemanticAccordion";

interface ArrivalsContainerProps {
  initialCategory?: string;
  initialArrivals?: ArrivalPet[];
}

const CATEGORY_LINKS: Record<string, string> = {
  freshwater: "https://sierrapetstracker.base44.app/widget/store?category=freshwater",
  saltwater: "https://sierrapetstracker.base44.app/widget/store?category=saltwater",
  reptiles: "https://sierrapetstracker.base44.app/widget/store?category=reptile",
  reptile: "https://sierrapetstracker.base44.app/widget/store?category=reptile",
  birds: "https://sierrapetstracker.base44.app/widget/store?category=bird",
  bird: "https://sierrapetstracker.base44.app/widget/store?category=bird",
  "small-animals": "https://sierrapetstracker.base44.app/widget/store?category=small_pet",
  "small-pets": "https://sierrapetstracker.base44.app/widget/store?category=small_pet",
  fish: "https://sierrapetstracker.base44.app/widget/store?category=freshwater",
  all: "https://sierrapetstracker.base44.app/widget/store",
};

const mapCategoryParam = (param: string): string => {
  const normalized = param.toLowerCase();
  if (normalized === "reptiles" || normalized === "reptile" || normalized === "exotic" || normalized === "exotic-pets") {
    return "reptiles";
  }
  if (normalized === "small-animals" || normalized === "small-animal" || normalized === "small-pets" || normalized === "small_pet" || normalized === "small-pet") {
    return "small-animals";
  }
  if (normalized === "bird" || normalized === "birds") {
    return "birds";
  }
  if (normalized === "saltwater" || normalized === "saltwater-fish") {
    return "saltwater";
  }
  if (normalized === "freshwater" || normalized === "freshwater-fish" || normalized === "fish" || normalized === "aquatic") {
    return "freshwater";
  }
  return "all";
};

export default function ArrivalsContainer({ initialCategory, initialArrivals }: ArrivalsContainerProps) {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState<string>(() => {
    return initialCategory ? mapCategoryParam(initialCategory) : "freshwater";
  });
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedPet, setSelectedPet] = useState<ArrivalPet | null>(null);
  const [arrivals, setArrivals] = useState<ArrivalPet[]>(initialArrivals || []);
  const [loading, setLoading] = useState(!initialArrivals);

  // Sync category changes to browser URL path
  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    const path = category === "all" ? "/arrivals" : `/arrivals/${category}`;
    window.history.pushState(null, "", path);
  };

  // Initialize category filter based on prop
  useEffect(() => {
    if (initialCategory) {
      setActiveCategory(mapCategoryParam(initialCategory));
    } else {
      setActiveCategory("freshwater");
    }
  }, [initialCategory]);

  // Listen to browser back/forward navigation (popstate)
  useEffect(() => {
    const handlePopState = () => {
      const pathname = window.location.pathname;
      const parts = pathname.split("/");
      const catParam = parts[2] || "freshwater";
      setActiveCategory(mapCategoryParam(catParam));
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Fetch arrivals from public DB API if not provided as prop
  useEffect(() => {
    if (!initialArrivals || initialArrivals.length === 0) {
      const loadArrivals = async () => {
        try {
          setLoading(true);
          const res = await fetch("/api/new-arrivals");
          const data = await res.json();
          if (data.success && data.arrivals) {
            setArrivals(data.arrivals);
          }
        } catch (err) {
          console.error("Failed to load arrivals dynamically from DB:", err);
        } finally {
          setLoading(false);
        }
      };
      loadArrivals();
    } else {
      setArrivals(initialArrivals);
      setLoading(false);
    }
  }, [initialArrivals]);

  // Get active breadcrumb label based on active category
  const getCategoryLabel = (catId: string) => {
    switch (catId) {
      case "freshwater": return "Freshwater Fish";
      case "saltwater": return "Saltwater Fish";
      case "reptiles":
      case "reptile": return "Reptiles";
      case "birds":
      case "bird": return "Birds";
      case "small-animals":
      case "small-pets": return "Small Pets";
      case "fish": return "Fish";
      default: return "All Arrivals";
    }
  };

  const currentCategoryLabel = getCategoryLabel(activeCategory);
  const currentTrackerUrl = CATEGORY_LINKS[activeCategory] || "https://sierrapetstracker.base44.app/widget/store";

  return (
    <main className="relative text-slate-800 min-h-screen overflow-x-hidden pb-24 bg-slate-50">
      {/* Hero Banner Section */}
      <ArrivalHero
        title={activeCategory === "all" ? "New Pet & Livestock Arrivals" : `New ${currentCategoryLabel} Arrivals`}
        subtitle="Explore our newest weekly arrivals. Healthy, well-cared-for pets are added regularly, so check back often to find your perfect match."
        image="/images/banner/shophero3.png"
        breadcrumbs={[
          {
            label: "Home",
            href: "/",
          },
          {
            label: "Arrival Pets",
            href: activeCategory !== "all" ? "/arrivals" : undefined,
          },
          ...(activeCategory !== "all"
            ? [
                {
                  label: currentCategoryLabel,
                },
              ]
            : []),
        ]}
      />

      <AeoDirectAnswerSnippet pageKey={activeCategory === "all" ? "arrivals" : `/arrivals/${activeCategory}`} />

      {/* Category Selection Filter & Search */}
      <ArrivalCategoryNav
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Live Pet Tracker Banner Card (Direct link to Base44 app tracker) */}
      <section className="container mx-auto px-4 sm:px-6 pt-6 max-w-7xl">
        <div className="bg-gradient-to-r from-[#003B73] to-[#005AA9] rounded-2xl p-5 sm:p-6 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider bg-white/15 px-3 py-1 rounded-full text-cyan-200 inline-block">
              Live Stock &amp; Shipment Tracker
            </span>
            <h3 className="text-lg sm:text-xl font-bold tracking-tight">
              View {currentCategoryLabel} on our Live Pet Tracker
            </h3>
            <p className="text-xs sm:text-sm text-blue-100 font-light">
              Check real-time tank arrivals, high-resolution photos, and weekly shipments updated directly from our store.
            </p>
          </div>

          <a
            href={currentTrackerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-white text-[#003B73] hover:bg-blue-50 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-105 active:scale-95 shrink-0 cursor-pointer"
          >
            <span>Open {currentCategoryLabel} Tracker</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Product/Pet Grid */}
      <ArrivalGrid
        pets={arrivals}
        activeCategory={activeCategory}
        searchQuery={searchQuery}
        onViewDetails={setSelectedPet}
      />

      {/* Date-Stamped Weekly Livestock Arrival Feed Table */}
      {arrivals.length > 0 && (
        <section className="container mx-auto px-4 sm:px-6 pb-12 max-w-7xl">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-extrabold text-[#002244]">
                  {currentCategoryLabel} — Weekly Livestock Arrival Feed
                </h2>
                <p className="text-xs text-slate-500">
                  Date-stamped in-store availability from our Renton, WA livestock database.
                </p>
              </div>
              <span className="text-xs font-bold text-[#005AA9] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full w-fit">
                Updated Weekly
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50/70 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-4">Species / Common Name</th>
                    <th className="py-3 px-4">Scientific Name / Variety</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Arrival Date</th>
                    <th className="py-3 px-4">Price</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {arrivals
                    .filter((pet) => {
                      if (activeCategory === "all") return true;
                      const cat = (pet.category || "").toLowerCase();
                      const sub = (pet.subcategory || "").toLowerCase();
                      if (activeCategory === "freshwater") return cat.includes("freshwater") || sub.includes("freshwater") || cat === "fish";
                      if (activeCategory === "saltwater") return cat.includes("saltwater") || sub.includes("saltwater");
                      if (activeCategory === "reptiles") return cat.includes("reptile");
                      if (activeCategory === "birds") return cat.includes("bird");
                      if (activeCategory === "small-animals") return cat.includes("small");
                      return cat.includes(activeCategory);
                    })
                    .slice(0, 30)
                    .map((pet) => (
                      <tr key={pet.id} className="hover:bg-blue-50/30 transition-colors">
                        <td className="py-3 px-4 font-bold text-slate-800">{pet.name}</td>
                        <td className="py-3 px-4 italic text-slate-600">
                          {pet.scientificName || pet.breed || "—"}
                        </td>
                        <td className="py-3 px-4 text-slate-600 capitalize">
                          {pet.subcategory || pet.category}
                        </td>
                        <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
                          {pet.arrivalDate || "Recent"}
                        </td>
                        <td className="py-3 px-4 font-semibold text-slate-800 whitespace-nowrap">
                          ${Number(pet.discountPrice ?? pet.price ?? 0).toFixed(2)}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold capitalize ${
                              pet.status === "available"
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                : "bg-slate-100 text-slate-600 border border-slate-200"
                            }`}
                          >
                            {pet.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Pet Details Modal */}
      <ArrivalModal
        pet={selectedPet}
        onClose={() => setSelectedPet(null)}
      />

      <DynamicSemanticAccordion pageKey={activeCategory === "all" ? "arrivals" : `/arrivals/${activeCategory}`} />
    </main>
  );
}
