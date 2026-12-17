"use client";

import React, { useState, useEffect } from "react";
import AeoDirectAnswerSnippet from "@/components/common/AeoDirectAnswerSnippet";
import DynamicSemanticAccordion from "@/components/common/DynamicSemanticAccordion";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Fish,
  Bird,
  ShieldCheck,
  CheckCircle2,
  X,
  Send,
  Sparkles,
  HelpCircle,
  Check,
  Search,
  ArrowRight,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface SpecialOrderPet {
  id: string;
  name: string;
  category: "fish" | "reptile" | "bird";
  type: string;
  leadTime: string;
  image: string;
  description: string;
  careDetails?: string;
  status?: string;
}

export default function SpecialOrderAnimalsPage() {
  const [pets, setPets] = useState<SpecialOrderPet[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPet, setSelectedPet] = useState<SpecialOrderPet | null>(null);
  const [isCustomRequest, setIsCustomRequest] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<"all" | "fish" | "reptile" | "bird">("all");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    customSpecies: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Captcha state
  const [captcha, setCaptcha] = useState({ num1: 4, num2: 5 });
  const [captchaInput, setCaptchaInput] = useState("");
  const [captchaError, setCaptchaError] = useState("");

  const generateNewCaptcha = () => {
    const n1 = Math.floor(Math.random() * 9) + 1;
    const n2 = Math.floor(Math.random() * 9) + 1;
    setCaptcha({ num1: n1, num2: n2 });
    setCaptchaInput("");
    setCaptchaError("");
  };

  useEffect(() => {
    fetch("/api/special-order-pets")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.pets)) {
          setPets(data.pets);
        }
      })
      .catch((err) => console.error("Failed to load special order pets:", err))
      .finally(() => setLoading(false));
  }, []);

  const ITEMS_PER_PAGE = 16;
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPets = pets.filter((pet) =>
    activeCategory === "all" ? true : pet.category === activeCategory
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredPets.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedPets = filteredPets.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else if (safePage <= 4) {
      pages.push(1, 2, 3, 4, 5, "...", totalPages);
    } else if (safePage >= totalPages - 3) {
      pages.push(1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
    } else {
      pages.push(1, "...", safePage - 1, safePage, safePage + 1, "...", totalPages);
    }
    return pages;
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleOpenModal = (pet: SpecialOrderPet | null) => {
    generateNewCaptcha();
    setIsSubmitting(false);
    if (pet) {
      setSelectedPet(pet);
      setIsCustomRequest(false);
      setFormData((prev) => ({ ...prev, customSpecies: pet.name }));
    } else {
      setSelectedPet(null);
      setIsCustomRequest(true);
      setFormData((prev) => ({ ...prev, customSpecies: "" }));
    }
    setIsModalOpen(true);
    setSubmitted(false);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setSelectedPet(null);
      setIsCustomRequest(false);
      setIsSubmitting(false);
      setCaptchaError("");
      setCaptchaInput("");
    }, 300);
  };

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();

    // Single-Click Lock guard
    if (isSubmitting) return;

    // Verify Captcha
    const expectedSum = captcha.num1 + captcha.num2;
    if (parseInt(captchaInput.trim(), 10) !== expectedSum) {
      setCaptchaError(`Incorrect answer. Please solve the security question.`);
      generateNewCaptcha();
      return;
    }

    setCaptchaError("");
    setIsSubmitting(true);

    try {
      await fetch("/api/special-order-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          customSpecies: formData.customSpecies || selectedPet?.name || "Special Order Request",
          notes: formData.notes,
        }),
      });
      setSubmitted(true);
    } catch (err) {
      console.error("Inquiry email API error:", err);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
      setTimeout(() => {
        setSubmitted(false);
        handleCloseModal();
      }, 4000);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 pb-24">
      {/* ─── Hero Banner Section (Matching In-Store Services Style) ─── */}
      <section className="relative overflow-hidden w-full h-[220px] sm:h-[260px] md:h-[420px] [clip-path:inset(0)]">
        {/* Background Image with Premium Overlay (Fixed Parallax) */}
        <div className="absolute md:fixed inset-x-0 top-0 w-full h-[220px] sm:h-[260px] md:h-[420px] pointer-events-none overflow-hidden z-0">
          {/* Mobile image */}
          <Image
            src="/images/banner/shophero5.png"
            alt="Special Order Animals & Fish"
            fill
            priority
            className="object-cover object-[center_60%] block md:hidden filter brightness-[0.9]"
            sizes="100vw"
          />
          {/* Desktop image */}
          <Image
            src="/images/services/s1.png"
            alt="Special Order Animals & Fish"
            fill
            priority
            className="object-cover object-center hidden md:block filter brightness-[0.9]"
            sizes="100vw"
          />
        </div>

        {/* Mobile overlay — darkens image so text is readable */}
        <div className="absolute inset-0 z-[2] block md:hidden bg-[linear-gradient(to_bottom,rgba(0,30,70,0.65)_0%,rgba(0,30,70,0.40)_60%,rgba(0,30,70,0.15)_100%)]" />

        {/* Centered text block */}
        <div className="absolute inset-x-0 top-0 z-[3] flex h-full flex-col items-center justify-center px-4 text-center">
          <div className="flex flex-col items-center justify-center max-w-4xl">
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-white drop-shadow-md md:bg-[linear-gradient(135deg,#003B73_0%,#005EA8_40%,#0077C8_75%,#1E8FD2_100%)] md:bg-clip-text md:text-transparent md:drop-shadow-none tracking-tight leading-tight mb-2 sm:mb-3">
              Special Order Pets &amp; Live Fish
            </h1>
            {/* Breadcrumb */}
            <nav
              aria-label="breadcrumb"
              className="flex flex-wrap items-center justify-center gap-0.5 text-xs sm:text-sm font-medium text-white drop-shadow-md md:text-slate-300 md:drop-shadow-none mb-3 sm:mb-4"
            >
              <span className="flex items-center gap-0.5">
                <Link
                  href="/"
                  className="text-white hover:text-cyan-300 md:text-slate-300 transition-colors duration-150 hover:underline"
                >
                  Home
                </Link>
                <span className="px-0.5 text-white/90 md:text-slate-400"> › </span>
              </span>
              <span className="flex items-center gap-0.5">
                <Link
                  href="/services"
                  className="text-white hover:text-cyan-300 md:text-slate-300 transition-colors duration-150 hover:underline"
                >
                  Services
                </Link>
                <span className="px-0.5 text-white/90 md:text-slate-400"> › </span>
              </span>
              <span className="flex items-center gap-0.5">
                <span className="font-bold text-white">Special Order Animals</span>
              </span>
            </nav>

            <div>
              <button
                onClick={() => handleOpenModal(null)}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#005AA9] hover:bg-[#004b8d] text-white px-5 sm:px-8 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl text-xs sm:text-base font-bold shadow-lg shadow-blue-500/20 hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <span>Request Custom Order / Species</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <AeoDirectAnswerSnippet pageKey="/special-order-animals" />

      {/* Category Overview Guide: Birds, Reptiles & Fish */}
      <section className="pt-8">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#005AA9] bg-blue-50 border border-blue-100 px-3.5 py-1.5 rounded-full">
              Ethical Sourcing &amp; Special Ordering
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-3 tracking-tight">
              Special Order Categories We Provide
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Through certified ethical breeders, aviary specialists, and quarantine facilities, we regularly source specific varieties across these pet categories:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Birds Category Card */}
            <div className="bg-white rounded-3xl p-6 border border-amber-200/80 shadow-xs flex flex-col justify-between hover:border-amber-300 transition-all">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700">
                    <Bird className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-lg text-slate-900">
                      Special Order Birds
                    </h3>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                      Ethical Aviaries
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Hand-fed companion birds and aviary species raised under responsible social standards:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Conures (Green Cheek, Sun, Pineapple)",
                    "Cockatiels (Pied, Pearl, Lutino)",
                    "Parrots & Macaws",
                    "Canaries & Finches (Gouldian, Zebra)",
                    "Parakeets & English Budgies",
                    "Lovebirds & Parrotlets",
                    "Cockatoos & Poicephalus",
                  ].map((item) => (
                    <span
                      key={item}
                      className="text-[11px] font-semibold bg-amber-50/70 border border-amber-200/60 text-amber-900 px-2.5 py-1 rounded-lg"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("bird");
                    handleOpenModal(null);
                  }}
                  className="text-xs font-bold text-amber-700 hover:text-amber-800 flex items-center gap-1 cursor-pointer"
                >
                  Request Special Order Bird <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Reptiles Category Card */}
            <div className="bg-white rounded-3xl p-6 border border-emerald-200/80 shadow-xs flex flex-col justify-between hover:border-emerald-300 transition-all">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-lg text-slate-900">
                      Special Order Reptiles
                    </h3>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                      Captive-Bred Specialists
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Captive-bred reptiles, geckos, and chelonians from responsible domestic breeders:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Bearded Dragons (Citrus, Hypo, Leatherback)",
                    "Leopard Geckos & African Fat-Tails",
                    "Crested Geckos & Gargoyle Geckos",
                    "Ball Pythons & Boas (Selected Morphs)",
                    "Corn, King & Milk Snakes",
                    "Chameleons (Veiled, Panther)",
                    "Tortoises (Russian, Greek, Hermann's)",
                  ].map((item) => (
                    <span
                      key={item}
                      className="text-[11px] font-semibold bg-emerald-50/70 border border-emerald-200/60 text-emerald-900 px-2.5 py-1 rounded-lg"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("reptile");
                    handleOpenModal(null);
                  }}
                  className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
                >
                  Request Special Order Reptile <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unlisted Species Request Banner Card */}
      <section className="pt-8">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="bg-gradient-to-r from-[#003d73] to-[#005AA9] text-white rounded-3xl p-8 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-black mb-2">
                Looking For A Specific Pet, Morph, or Live Fish?
              </h3>
              <p className="text-xs md:text-sm text-blue-100/90 font-light max-w-xl">
                We work directly with certified breeders and ethical distributors nationwide. Tell us what category, species, size, or morph you need and we will check availability and pricing for you!
              </p>
            </div>
            <button
              onClick={() => handleOpenModal(null)}
              className="bg-white text-[#003d73] hover:bg-blue-50 px-6 py-3.5 rounded-full text-xs font-extrabold tracking-wide shrink-0 transition-all shadow-md hover:scale-105 active:scale-95 cursor-pointer"
            >
              Request Custom Order
            </button>
          </div>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <section className="pt-8">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 bg-white p-2 rounded-2xl sm:rounded-full border border-slate-200 shadow-xs max-w-xl mx-auto">
            {[
              { id: "all", label: "All Animals" },
              { id: "bird", label: "🐦 Birds" },
              { id: "reptile", label: "🦎 Reptiles" },
              { id: "fish", label: "🐠 Live Fish" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as any)}
                className={`px-4 sm:px-5 py-2 rounded-xl sm:rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeCategory === tab.id
                    ? "bg-[#005AA9] text-white shadow-md shadow-blue-500/20 scale-105"
                    : "text-slate-600 hover:text-[#005AA9] hover:bg-slate-50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid of Special Order Pets */}
      <section className="pt-6">
        <div className="container mx-auto px-6 max-w-6xl">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400">
              <RefreshCw className="w-8 h-8 animate-spin mb-3 text-[#005AA9]" />
              <p className="text-sm font-medium">Loading special order pets &amp; fish...</p>
            </div>
          ) : filteredPets.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center max-w-lg mx-auto border border-slate-200 shadow-sm">
             
              <h3 className="text-2xl font-extrabold text-slate-800 mb-2">No Special Order Pets Listed Currently</h3>
              <p className="text-xs text-slate-500 mb-6 leading-relaxed">
                There are currently no listed pets in this category. You can submit a custom order request for any species you need!
              </p>
              <button
                onClick={() => handleOpenModal(null)}
                className="bg-[#005AA9] hover:bg-[#00407a] text-white px-6 py-3 rounded-full text-xs font-bold transition-all shadow-md cursor-pointer"
              >
                Submit Custom Species Request
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {paginatedPets.map((pet) => (
                  <div
                    key={pet.id}
                    className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={pet.image || "/placeholder-product.png"}
                          alt={pet.name}
                          onError={(e) => {
                            const img = e.currentTarget;
                            if (!img.dataset.fallbackApplied) {
                              img.dataset.fallbackApplied = "true";
                              img.src = "/placeholder-product.png";
                            }
                          }}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute top-4 left-4 bg-[#005AA9] text-white text-[10px] font-black uppercase px-3 py-1 rounded-full shadow-sm">
                          Special Order
                        </span>
                      </div>

                      <div className="p-6">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-[#005AA9] uppercase tracking-wider">
                            {pet.type}
                          </span>
                          <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                            Est. Arrival : {pet.leadTime}
                          </span>
                        </div>

                        <h3 className="text-xl font-extrabold text-slate-900 mb-2">
                          {pet.name}
                        </h3>
                      </div>
                    </div>

                    <div className="p-6 pt-0 border-t border-slate-100 mt-4">
                      <button
                        onClick={() => handleOpenModal(pet)}
                        className="w-full bg-[#005AA9] hover:bg-[#00407a] text-white py-3 rounded-2xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>Inquire For Pricing</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-200/80">
                  <p className="text-xs font-semibold text-slate-500">
                    Showing{" "}
                    <span className="font-bold text-slate-800">
                      {startIndex + 1}–{Math.min(startIndex + ITEMS_PER_PAGE, filteredPets.length)}
                    </span>{" "}
                    of{" "}
                    <span className="font-bold text-slate-800">{filteredPets.length}</span>{" "}
                    special order pets
                  </p>

                  <div className="flex items-center gap-1.5 flex-wrap justify-center">
                    <button
                      type="button"
                      disabled={safePage === 1}
                      onClick={() => handlePageChange(safePage - 1)}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-[#005AA9] hover:text-[#005AA9] disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer"
                      aria-label="Previous page"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    {getPageNumbers().map((page, idx) =>
                      page === "..." ? (
                        <span key={`dots-${idx}`} className="px-2 text-slate-400 select-none text-sm">
                          ...
                        </span>
                      ) : (
                        <button
                          key={page}
                          type="button"
                          onClick={() => handlePageChange(Number(page))}
                          className={`h-10 min-w-10 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            safePage === page
                              ? "bg-[#005AA9] text-white shadow-md shadow-blue-500/20"
                              : "bg-white border border-slate-200 text-slate-700 hover:border-[#005AA9] hover:text-[#005AA9]"
                          }`}
                        >
                          {page}
                        </button>
                      )
                    )}

                    <button
                      type="button"
                      disabled={safePage === totalPages}
                      onClick={() => handlePageChange(safePage + 1)}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-[#005AA9] hover:text-[#005AA9] disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer"
                      aria-label="Next page"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Inquiry & Custom Order Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white w-full max-w-lg rounded-3xl p-8 shadow-2xl z-10 border border-slate-100"
            >
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 text-slate-600 p-2 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
               
                <h3 className="text-2xl font-black text-slate-900">
                  {isCustomRequest ? "Request Any Fish or Animal" : selectedPet?.name}
                </h3>
                <p className="text-xs text-slate-500 font-medium mt-1">
                  Submit your details below and our team will check breeder stock and contact you with a price quote.
                </p>
              </div>

              {!submitted ? (
                <form onSubmit={handleSubmitInquiry} className="space-y-4">
                  {isCustomRequest && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                          Animal Category *
                        </label>
                        <select
                          value={activeCategory === "all" ? "bird" : activeCategory}
                          onChange={(e: any) => setActiveCategory(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-bold focus:outline-none focus:border-[#005AA9]"
                        >
                          <option value="bird">🐦 Bird (Conures, Parrots, Cockatiels, Canaries...)</option>
                          <option value="reptile">🦎 Reptile (Bearded Dragons, Geckos, Snakes, Tortoises...)</option>
                          <option value="fish">🐠 Live Fish (Discus, Cichlids, Rare Tropicals...)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                          Requested Animal / Species Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder={
                            activeCategory === "bird"
                              ? "e.g. Green Cheek Conure, Pearl Cockatiel, Sun Conure..."
                              : activeCategory === "reptile"
                              ? "e.g. Bearded Dragon Hypo Morph, Crested Gecko, Russian Tortoise..."
                              : "e.g. Wild Blue Discus, Frontosa Cichlid, Zebra Pleco..."
                          }
                          value={formData.customSpecies}
                          onChange={(e) => setFormData({ ...formData, customSpecies: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-medium focus:outline-none focus:border-[#005AA9]"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-medium focus:outline-none focus:border-[#005AA9]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="425-xxx-xxxx"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-medium focus:outline-none focus:border-[#005AA9]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-medium focus:outline-none focus:border-[#005AA9]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Specific Size / Quantity / Color Preference
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Mention preferred size, pair vs single, or timeline..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-medium focus:outline-none focus:border-[#005AA9]"
                    />
                  </div>

                  {/* ── Captcha Security Verification (Theme Styled) ── */}
                  <div className="rounded-2xl border-2 border-blue-200 bg-[#edf6fc] p-3.5 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 uppercase tracking-wide">
                        <ShieldCheck className="w-4 h-4 text-[#005AA9]" />
                        <span>Security Verification *</span>
                      </div>
                      <button
                        type="button"
                        onClick={generateNewCaptcha}
                        title="Generate new question"
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#005AA9] hover:underline cursor-pointer"
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span>New Question</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <div className="bg-white border-2 border-[#b9def8] rounded-xl px-3.5 py-2 text-xs font-mono font-bold text-[#003B73] shadow-2xs select-none tracking-wider">
                        {captcha.num1} + {captcha.num2} = ?
                      </div>
                      <input
                        type="number"
                        required
                        placeholder="Answer"
                        value={captchaInput}
                        onChange={(e) => {
                          setCaptchaInput(e.target.value);
                          if (captchaError) setCaptchaError("");
                        }}
                        className="w-24 bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-center text-slate-900 focus:outline-none focus:border-[#005AA9] shadow-2xs"
                      />
                    </div>

                    {captchaError && (
                      <p className="text-[11px] font-bold text-red-600">
                        {captchaError}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#005AA9] hover:bg-[#00407a] disabled:opacity-60 disabled:cursor-not-allowed text-white py-3.5 rounded-2xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer mt-5"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Submitting Request...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Special Order Request</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-2xl p-6 text-center">
                  <Check className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                  <h4 className="text-lg font-extrabold mb-1">Request Submitted!</h4>
                  <p className="text-xs font-medium text-emerald-700">
                    Our team will check current supplier availability for {formData.customSpecies || selectedPet?.name} and contact you at {formData.phone || formData.email} with pricing options.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <DynamicSemanticAccordion pageKey="/special-order-animals" />
    </main>
  );
}
