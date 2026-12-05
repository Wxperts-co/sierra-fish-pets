"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  FileText,
  ArrowLeft,
  Eye,
  Layers,
  ChevronRight,
  ZoomIn,
  X,
  Sparkles,
  Grid,
} from "lucide-react";
import AeoDirectAnswerSnippet from "@/components/common/AeoDirectAnswerSnippet";
import DynamicSemanticAccordion from "@/components/common/DynamicSemanticAccordion";

interface Flyer {
  _id?: string;
  id: string;
  title: string;
  description?: string;
  image: string;
  startDate?: string;
  endDate?: string;
  isActive: boolean;
  order: number;
}

const FALLBACK_FLYER: Flyer = {
  id: "default-flyer",
  title: "Weekly Specials & Featured Deals",
  description:
    "Explore our latest deals, featured pets, and high-quality supplies currently on special in-store and online.",
  image: "/images/flyers.png",
  isActive: true,
  order: 1,
};

export default function FlyersPage() {
  const [flyers, setFlyers] = useState<Flyer[]>([FALLBACK_FLYER]);
  const [selectedFlyerIndex, setSelectedFlyerIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"tabs" | "all">("tabs");
  const [lightboxImage, setLightboxImage] = useState<{ src: string; title: string } | null>(null);
  const [loading, setLoading] = useState(true);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (!img.dataset.fallbackApplied) {
      img.dataset.fallbackApplied = "true";
      img.src = "/images/flyers.png";
    }
  };

  // Fetch active flyers
  useEffect(() => {
    let isMounted = true;
    const fetchActiveFlyers = async () => {
      try {
        const res = await fetch("/api/flyers");
        const data = await res.json();
        if (isMounted && data.success && Array.isArray(data.flyers) && data.flyers.length > 0) {
          setFlyers(data.flyers);
        }
      } catch (err) {
        console.warn("Could not fetch flyers from API, using fallback:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchActiveFlyers();
    return () => {
      isMounted = false;
    };
  }, []);

  const activeFlyer = flyers[selectedFlyerIndex] || flyers[0];

  return (
    <main className="relative text-slate-800 min-h-screen overflow-x-hidden pb-24 bg-slate-50">
      {/* ─── HERO HEADER SECTION ─── */}
      <section className="relative overflow-hidden w-full h-[200px] sm:h-[260px] md:h-[420px] [clip-path:inset(0)]">
        {/* Image — clipped to banner bounds */}
        <div className="absolute md:fixed inset-x-0 top-0 w-full h-[200px] sm:h-[260px] md:h-[420px] pointer-events-none overflow-hidden z-0">
          {/* Mobile image */}
          <Image
            src="/images/banner/shophero5.png"
            alt="Weekly flyers banner"
            fill
            priority
            className="object-cover object-[center_60%] block md:hidden"
            sizes="100vw"
          />
          {/* Desktop image */}
          <Image
            src="/images/banner/shophero3.png"
            alt="Weekly flyers banner"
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
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center justify-center"
          >
            <h1 className="mb-4 text-[clamp(2rem,4.5vw,3rem)] font-black leading-[1.05] tracking-[-0.03em] text-white drop-shadow-md md:bg-[linear-gradient(135deg,#003B73_0%,#005EA8_40%,#0077C8_75%,#1E8FD2_100%)] md:bg-clip-text md:text-transparent md:drop-shadow-none">
              Weekly Flyers &amp; Specials
            </h1>

            {/* Breadcrumb */}
            <nav
              aria-label="breadcrumb"
              className="flex flex-wrap items-center justify-center gap-0.5 text-sm font-medium text-white drop-shadow-md md:text-slate-500 md:drop-shadow-none"
            >
              <span className="flex items-center gap-0.5">
                <Link
                  href="/"
                  className="text-white md:text-slate-500 transition-colors duration-150 hover:text-[#00aaff] hover:underline"
                >
                  Home
                </Link>
                <span className="px-0.5 text-white/90 md:text-slate-400"> › </span>
              </span>
              <span className="flex items-center gap-0.5">
                <span className="font-bold text-[#0d1b2a] md:text-[#0d1b2a] text-white">
                  Weekly Flyers
                </span>
              </span>
            </nav>
          </motion.div>
        </div>
      </section>

      <AeoDirectAnswerSnippet pageKey="flyers" />

      {/* ─── FLYERS CONTENT SECTION ─── */}
      <section className="container mx-auto px-4 sm:px-6 max-w-5xl mt-12">
        {/* Header/Actions Sub-bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 border-b border-slate-200/80 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#005AA9] text-xs font-bold uppercase tracking-wider mb-2 border border-blue-100">
              <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
              Latest In-Store &amp; Online Specials
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#002244] leading-tight">
              Current Offers &amp; Promotional Deals
            </h2>
            <p className="mt-2 text-slate-500 text-sm max-w-xl font-normal leading-relaxed">
              Explore our current promotional flyers, featured pets, and high-quality supplies on special at Sierra Fish &amp; Pets in Renton.
            </p>
          </div>

          {/* Quick Actions & View Mode Toggle */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {flyers.length > 1 && (
              <div className="flex items-center p-1 bg-slate-200/70 rounded-xl text-xs font-bold">
                <button
                  onClick={() => setViewMode("tabs")}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    viewMode === "tabs"
                      ? "bg-white text-[#005AA9] shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Tabbed View
                </button>
                <button
                  onClick={() => setViewMode("all")}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    viewMode === "all"
                      ? "bg-white text-[#005AA9] shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  View All Deals ({flyers.length})
                </button>
              </div>
            )}

            <a
              href={activeFlyer.image}
              download={`${activeFlyer.id || "sierra-weekly-flyer"}.png`}
              className="inline-flex items-center gap-2 bg-[#005AA9] hover:bg-[#004b8d] text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md shadow-blue-500/10 transition-all duration-200 active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>Download Flyer</span>
            </a>
          </div>
        </div>

        {/* ── Multi-Flyer Selection Tabs ── */}
        {flyers.length > 1 && viewMode === "tabs" && (
          <div className="mb-6 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
            {flyers.map((flyer, index) => {
              const isSelected = index === selectedFlyerIndex;
              return (
                <button
                  key={flyer.id || index}
                  onClick={() => setSelectedFlyerIndex(index)}
                  className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2 border ${
                    isSelected
                      ? "bg-[#005AA9] text-white border-[#005AA9] shadow-md shadow-blue-500/20"
                      : "bg-white text-slate-700 hover:text-[#005AA9] border-slate-200 hover:border-blue-300 shadow-xs"
                  }`}
                >
                  <span>{flyer.title || `Flyer ${index + 1}`}</span>
                  {isSelected && <ChevronRight className="w-3.5 h-3.5 text-cyan-300" />}
                </button>
              );
            })}
          </div>
        )}

        {/* ── DISPLAY VIEW: TABBED MODE ── */}
        {viewMode === "tabs" && (
          <motion.div
            key={activeFlyer.id || selectedFlyerIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-3xl border border-slate-200/70 p-4 md:p-8 shadow-xl shadow-slate-100/50 flex flex-col items-center space-y-6"
          >
            {/* Flyer Title & Description */}
            <div className="text-center max-w-2xl px-2">
              <h3 className="text-xl md:text-2xl font-black text-[#002244] tracking-tight">
                {activeFlyer.title}
              </h3>
              {activeFlyer.description && (
                <p className="mt-1.5 text-slate-500 text-sm font-normal leading-relaxed">
                  {activeFlyer.description}
                </p>
              )}
            </div>

            {/* Flyer Image Container */}
            <div
              onClick={() =>
                setLightboxImage({ src: activeFlyer.image, title: activeFlyer.title })
              }
              className="relative w-full overflow-hidden rounded-2xl bg-slate-50 shadow-inner group border border-slate-100 flex justify-center cursor-zoom-in"
              title="Click to zoom in"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeFlyer.image}
                alt={activeFlyer.title || "Sierra Flyer"}
                onError={handleImageError}
                className="w-auto h-auto max-w-full max-h-[85vh] object-contain rounded-2xl transition-all duration-300 group-hover:scale-[1.01]"
              />

              {/* Zoom hint overlay */}
              <div className="absolute bottom-4 right-4 bg-slate-900/70 text-white text-xs font-bold px-3 py-1.5 rounded-xl backdrop-blur-xs flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity pointer-events-none">
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Click to Zoom</span>
              </div>
            </div>

            {/* Actions & Footer note */}
            <div className="mt-4 flex flex-col sm:flex-row items-center justify-between w-full text-center sm:text-left gap-4 text-xs text-slate-400 font-medium pt-6 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#005AA9]" />
                <span>Offers valid while supplies last. Selection and pricing may vary.</span>
              </div>
              <div className="flex items-center gap-4">
                <a
                  href={activeFlyer.image}
                  download={`${activeFlyer.id || "flyer"}.png`}
                  className="inline-flex items-center gap-1.5 text-[#005AA9] hover:underline font-bold"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download This Flyer</span>
                </a>
                <span className="text-slate-300">|</span>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-1.5 text-slate-600 hover:text-[#005AA9] hover:underline font-bold"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Shop Online</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}

        {/* ── DISPLAY VIEW: ALL FLYERS STACKED ── */}
        {viewMode === "all" && (
          <div className="space-y-12">
            {flyers.map((flyer, index) => (
              <motion.div
                key={flyer.id || index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-3xl border border-slate-200/70 p-4 md:p-8 shadow-xl shadow-slate-100/50 flex flex-col items-center space-y-6"
              >
                {/* Header */}
                <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div className="text-center sm:text-left">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#005AA9]">
                      Deal Flyer #{index + 1}
                    </span>
                    <h3 className="text-xl md:text-2xl font-black text-[#002244] mt-0.5">
                      {flyer.title}
                    </h3>
                    {flyer.description && (
                      <p className="text-slate-500 text-xs sm:text-sm mt-1">{flyer.description}</p>
                    )}
                  </div>
                  <a
                    href={flyer.image}
                    download={`${flyer.id || `flyer-${index + 1}`}.png`}
                    className="inline-flex items-center gap-1.5 bg-blue-50 hover:bg-blue-100 text-[#005AA9] px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                </div>

                {/* Image */}
                <div
                  onClick={() => setLightboxImage({ src: flyer.image, title: flyer.title })}
                  className="relative w-full overflow-hidden rounded-2xl bg-slate-50 group border border-slate-100 flex justify-center cursor-zoom-in p-2"
                  title="Click to zoom in"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={flyer.image}
                    alt={flyer.title}
                    onError={handleImageError}
                    className="w-auto h-auto max-w-full max-h-[85vh] object-contain rounded-2xl transition-all duration-300 group-hover:scale-[1.01]"
                  />
                  <div className="absolute bottom-4 right-4 bg-slate-900/70 text-white text-xs font-bold px-3 py-1.5 rounded-xl backdrop-blur-xs flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>Click to Zoom</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* ── Lightbox Zoom Modal ── */}
      <AnimatePresence>
        {lightboxImage && (
          <div
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md cursor-zoom-out"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl max-h-[92vh] bg-white rounded-3xl p-4 shadow-2xl overflow-hidden flex flex-col items-center cursor-default"
            >
              <div className="w-full flex items-center justify-between pb-3 border-b border-slate-100 mb-3 px-2">
                <h4 className="text-sm md:text-base font-bold text-slate-800">
                  {lightboxImage.title}
                </h4>
                <button
                  onClick={() => setLightboxImage(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-auto max-h-[78vh] w-full flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={lightboxImage.src}
                  alt={lightboxImage.title}
                  onError={handleImageError}
                  className="max-w-full max-h-full object-contain rounded-xl"
                />
              </div>

              <div className="w-full pt-3 border-t border-slate-100 flex items-center justify-between mt-3 px-2 text-xs text-slate-500">
                <span>Offers valid while supplies last.</span>
                <a
                  href={lightboxImage.src}
                  download="sierra-flyer.png"
                  className="inline-flex items-center gap-1.5 bg-[#005AA9] hover:bg-[#003B73] text-white px-4 py-2 rounded-xl font-bold shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Flyer</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <DynamicSemanticAccordion pageKey="flyers" />
    </main>
  );
}
