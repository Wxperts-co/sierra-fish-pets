"use client";

import React, { Suspense } from "react";
import { GalleryContent } from "@/components/gallery/GalleryContent";

export default function GalleryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 pt-24 text-center">Loading Gallery...</div>}>
      <GalleryContent />
    </Suspense>
  );
}
