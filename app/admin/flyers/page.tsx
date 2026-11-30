"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  UploadCloud,
  FileImage,
  Eye,
  Download,
  Trash2,
  Edit2,
  Plus,
  CheckCircle2,
  AlertCircle,
  Loader2,
  X,
  Calendar,
  Layers,
  Sparkles,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";
import { showSuccessToast, showErrorToast } from "@/lib/toast";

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
  createdAt?: string;
}

export default function AdminFlyersPage() {
  const [flyers, setFlyers] = useState<Flyer[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFlyer, setEditingFlyer] = useState<Flyer | null>(null);
  const [viewingFlyer, setViewingFlyer] = useState<Flyer | null>(null);

  // Form State
  const [formTitle, setFormTitle] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formOrder, setFormOrder] = useState<number>(0);
  const [formIsActive, setFormIsActive] = useState<boolean>(true);
  const [formImageUrl, setFormImageUrl] = useState("");

  // Upload State
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Fetch flyers on mount
  const fetchFlyers = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/flyers?all=true");
      if (data.success && Array.isArray(data.flyers)) {
        setFlyers(data.flyers);
      }
    } catch (err) {
      console.error("Failed to load flyers:", err);
      showErrorToast("Failed to fetch flyers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFlyers();
  }, []);

  // Stats
  const totalFlyers = flyers.length;
  const activeFlyers = flyers.filter((f) => f.isActive).length;
  const inactiveFlyers = totalFlyers - activeFlyers;

  // Drag handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type.startsWith("image/")) {
        setFile(droppedFile);
        setPreviewUrl(URL.createObjectURL(droppedFile));
      } else {
        showErrorToast("Please select an image file only.");
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type.startsWith("image/")) {
        setFile(selectedFile);
        setPreviewUrl(URL.createObjectURL(selectedFile));
      } else {
        showErrorToast("Please select an image file only.");
      }
    }
  };

  // Open modal for adding
  const handleOpenAddModal = () => {
    setEditingFlyer(null);
    setFormTitle("");
    setFormDescription("");
    setFormOrder(flyers.length + 1);
    setFormIsActive(true);
    setFormImageUrl("");
    setFile(null);
    setPreviewUrl(null);
    setIsModalOpen(true);
  };

  // Open modal for editing
  const handleOpenEditModal = (flyer: Flyer) => {
    setEditingFlyer(flyer);
    setFormTitle(flyer.title);
    setFormDescription(flyer.description || "");
    setFormOrder(flyer.order || 0);
    setFormIsActive(flyer.isActive);
    setFormImageUrl(flyer.image);
    setFile(null);
    setPreviewUrl(flyer.image);
    setIsModalOpen(true);
  };

  // Toggle active status directly
  const handleToggleActive = async (flyer: Flyer) => {
    try {
      const updatedStatus = !flyer.isActive;
      const { data } = await axios.patch(`/api/flyers/${flyer.id}`, {
        isActive: updatedStatus,
      });
      if (data.success) {
        setFlyers((prev) =>
          prev.map((f) => (f.id === flyer.id ? { ...f, isActive: updatedStatus } : f))
        );
        showSuccessToast(
          `Flyer "${flyer.title}" is now ${updatedStatus ? "Active" : "Hidden"}`
        );
      }
    } catch (err) {
      console.error(err);
      showErrorToast("Failed to update status");
    }
  };

  // Delete flyer
  const handleDeleteFlyer = async (flyer: Flyer) => {
    if (!window.confirm(`Are you sure you want to delete flyer "${flyer.title}"?`)) return;

    try {
      const { data } = await axios.delete(`/api/flyers/${flyer.id}`);
      if (data.success) {
        setFlyers((prev) => prev.filter((f) => f.id !== flyer.id));
        showSuccessToast("Flyer deleted successfully");
      }
    } catch (err) {
      console.error(err);
      showErrorToast("Failed to delete flyer");
    }
  };

  // Submit Add / Edit Form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formTitle.trim()) {
      showErrorToast("Please enter a title for this flyer.");
      return;
    }

    try {
      setSubmitting(true);
      let finalImageUrl = formImageUrl;

      // If user selected a new file, upload it first
      if (file) {
        setUploading(true);
        const formData = new FormData();
        formData.append("file", file);

        const uploadRes = await axios.post("/api/admin/upload-flyer", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        if (!uploadRes.data.success || !uploadRes.data.url) {
          throw new Error(uploadRes.data.message || "Failed to upload image file");
        }
        finalImageUrl = uploadRes.data.url;
      }

      if (!finalImageUrl) {
        showErrorToast("Please upload an image for the flyer.");
        setSubmitting(false);
        setUploading(false);
        return;
      }

      const payload = {
        title: formTitle.trim(),
        description: formDescription.trim(),
        image: finalImageUrl,
        order: Number(formOrder) || 0,
        isActive: formIsActive,
      };

      if (editingFlyer) {
        // Update existing flyer
        const { data } = await axios.patch(`/api/flyers/${editingFlyer.id}`, payload);
        if (data.success) {
          showSuccessToast("Flyer updated successfully!");
          setFlyers((prev) =>
            prev.map((f) => (f.id === editingFlyer.id ? { ...f, ...payload } : f))
          );
          setIsModalOpen(false);
        } else {
          showErrorToast(data.message || "Failed to update flyer");
        }
      } else {
        // Create new flyer
        const { data } = await axios.post("/api/flyers", payload);
        if (data.success) {
          showSuccessToast("New flyer published successfully!");
          setFlyers((prev) => [data.flyer, ...prev]);
          setIsModalOpen(false);
        } else {
          showErrorToast(data.message || "Failed to create flyer");
        }
      }
    } catch (err: any) {
      console.error(err);
      showErrorToast(err.response?.data?.message || err.message || "An error occurred");
    } finally {
      setSubmitting(false);
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* ── Page Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">
            Manage Flyers &amp; Deals
          </h1>
          <p className="mt-1 text-sm text-slate-500 font-light max-w-2xl">
            Upload and organize multiple promotional flyers so customers can view all current deals, specials, and discounts across departments.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="inline-flex items-center gap-2 bg-[#005AA9] hover:bg-[#003B73] text-white px-5 py-3 rounded-2xl font-bold text-sm shadow-md transition-all hover:scale-105 active:scale-95 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Flyer</span>
        </button>
      </div>

      {/* ── Stats Strip ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Flyers</p>
            <h3 className="text-2xl font-black text-slate-800 mt-1">{loading ? "..." : totalFlyers}</h3>
          </div>
          <div className="p-3 bg-blue-50 text-[#005AA9] rounded-xl">
            <Layers className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active on Storefront</p>
            <h3 className="text-2xl font-black text-emerald-600 mt-1">{loading ? "..." : activeFlyers}</h3>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Hidden / Draft</p>
            <h3 className="text-2xl font-black text-slate-500 mt-1">{loading ? "..." : inactiveFlyers}</h3>
          </div>
          <div className="p-3 bg-slate-100 text-slate-500 rounded-xl">
            <Calendar className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* ── Flyers Grid ── */}
      {loading ? (
        <div className="p-16 flex flex-col items-center justify-center gap-3 bg-white rounded-3xl border border-slate-200 text-slate-400">
          <Loader2 className="w-8 h-8 animate-spin text-[#005AA9]" />
          <span className="text-sm font-semibold">Loading flyers...</span>
        </div>
      ) : flyers.length === 0 ? (
        <div className="p-16 flex flex-col items-center justify-center gap-4 bg-white rounded-3xl border-2 border-dashed border-slate-200 text-center">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#005AA9] flex items-center justify-center">
            <UploadCloud className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800">No Flyers Yet</h3>
            <p className="text-xs text-slate-500 max-w-sm mt-1">
              Click &ldquo;Add New Flyer&rdquo; to publish your first weekly flyer or department specials.
            </p>
          </div>
          <button
            onClick={handleOpenAddModal}
            className="inline-flex items-center gap-2 bg-[#005AA9] hover:bg-[#003B73] text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-md transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Upload Flyer</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {flyers.map((flyer) => (
            <div
              key={flyer.id}
              className={`bg-white rounded-3xl border overflow-hidden shadow-sm transition-all flex flex-col justify-between hover:shadow-md ${
                flyer.isActive ? "border-slate-200" : "border-slate-200/60 opacity-80"
              }`}
            >
              {/* Flyer Image Preview */}
              <div className="relative w-full aspect-[4/3] bg-slate-50 border-b border-slate-100 group flex items-center justify-center overflow-hidden p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={flyer.image}
                  alt={flyer.title}
                  className="max-w-full max-h-full object-contain rounded-xl transition-transform duration-300 group-hover:scale-105"
                />

                {/* Status Badge */}
                <div className="absolute top-3 left-3">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold shadow-xs ${
                      flyer.isActive
                        ? "bg-emerald-500 text-white"
                        : "bg-slate-400 text-white"
                    }`}
                  >
                    {flyer.isActive ? "Active on Site" : "Hidden"}
                  </span>
                </div>

                {/* Quick overlay buttons */}
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    onClick={() => setViewingFlyer(flyer)}
                    className="p-2.5 rounded-xl bg-white text-slate-800 hover:bg-slate-100 font-bold text-xs shadow-md flex items-center gap-1.5"
                    title="View Full Size"
                  >
                    <Eye className="w-4 h-4 text-[#005AA9]" />
                    <span>View</span>
                  </button>
                  <a
                    href={flyer.image}
                    download={`${flyer.id}.png`}
                    className="p-2.5 rounded-xl bg-white text-slate-800 hover:bg-slate-100 font-bold text-xs shadow-md flex items-center gap-1.5"
                    title="Download"
                  >
                    <Download className="w-4 h-4 text-emerald-600" />
                    <span>Download</span>
                  </a>
                </div>
              </div>

              {/* Flyer Details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-slate-900 text-base leading-snug">
                      {flyer.title}
                    </h3>
                    <span className="text-[11px] font-semibold text-slate-400 bg-slate-50 px-2 py-0.5 rounded-md border shrink-0">
                      Order: {flyer.order}
                    </span>
                  </div>
                  {flyer.description && (
                    <p className="text-xs text-slate-500 font-normal line-clamp-2 leading-relaxed">
                      {flyer.description}
                    </p>
                  )}
                </div>

                {/* Card Actions */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                  <button
                    onClick={() => handleToggleActive(flyer)}
                    className={`inline-flex items-center gap-1.5 font-bold px-3 py-1.5 rounded-xl transition-all ${
                      flyer.isActive
                        ? "text-emerald-700 bg-emerald-50 hover:bg-emerald-100"
                        : "text-slate-600 bg-slate-100 hover:bg-slate-200"
                    }`}
                  >
                    {flyer.isActive ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
                    <span>{flyer.isActive ? "Active" : "Hidden"}</span>
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleOpenEditModal(flyer)}
                      className="p-2 text-slate-600 hover:text-[#005AA9] hover:bg-blue-50 rounded-xl transition-all"
                      title="Edit Flyer"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteFlyer(flyer)}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                      title="Delete Flyer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Add / Edit Flyer Modal ── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black text-slate-800">
                  {editingFlyer ? "Edit Flyer" : "Add New Flyer"}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {editingFlyer
                    ? "Update flyer details or replace the flyer image."
                    : "Upload a new flyer to feature additional store deals and promotions."}
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body / Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* Image Upload Area */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                  Flyer Image <span className="text-red-500">*</span>
                </label>

                {previewUrl ? (
                  <div className="relative w-full aspect-[16/9] rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden flex items-center justify-center p-2 group">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={previewUrl}
                      alt="Flyer Preview"
                      className="max-w-full max-h-full object-contain rounded-xl"
                    />
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                      <label
                        htmlFor="modal-flyer-file-input"
                        className="cursor-pointer bg-white text-slate-800 px-4 py-2 rounded-xl text-xs font-bold shadow-md hover:bg-slate-100 transition-all"
                      >
                        Change Image
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setFile(null);
                          setPreviewUrl(null);
                          setFormImageUrl("");
                        }}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md transition-all"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    className={`relative border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center text-center transition-all cursor-pointer ${
                      dragActive
                        ? "border-[#005AA9] bg-blue-50/50"
                        : "border-slate-300 hover:border-slate-400 bg-slate-50/50"
                    }`}
                  >
                    <input
                      id="modal-flyer-file-input"
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <UploadCloud className="w-10 h-10 text-slate-400 mb-2" />
                    <p className="text-sm font-bold text-slate-700">
                      Click to upload or drag &amp; drop
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      PNG, JPG, or WEBP (up to 10MB)
                    </p>
                  </div>
                )}
              </div>

              {/* Title */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                  Flyer Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Weekly Specials, Aquatics Month Deals, Reptile Sales..."
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#005AA9] text-sm text-slate-800"
                />
              </div>

              {/* Description / Promo details */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                  Description / Promo Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Valid this week while supplies last. In-store only."
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#005AA9] text-sm text-slate-800"
                />
              </div>

              {/* Order & Active Switch */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formOrder}
                    onChange={(e) => setFormOrder(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#005AA9] text-sm text-slate-800"
                  />
                  <p className="text-[11px] text-slate-400">Lower numbers display first.</p>
                </div>

                <div className="space-y-1.5 flex flex-col justify-end">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                    Visibility
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formIsActive}
                      onChange={(e) => setFormIsActive(e.target.checked)}
                      className="w-4 h-4 text-[#005AA9] rounded focus:ring-blue-400"
                    />
                    <span className="text-xs font-bold text-slate-700">
                      Active on Storefront
                    </span>
                  </label>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 bg-[#005AA9] hover:bg-[#003B73] disabled:opacity-50 text-white px-6 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all active:scale-95"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <span>{editingFlyer ? "Update Flyer" : "Publish Flyer"}</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Full Resolution Preview Modal ── */}
      {viewingFlyer && (
        <div
          onClick={() => setViewingFlyer(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl max-h-[90vh] bg-white rounded-3xl p-4 shadow-2xl overflow-hidden flex flex-col items-center cursor-default"
          >
            <div className="w-full flex items-center justify-between pb-3 border-b border-slate-100 mb-3 px-2">
              <h3 className="text-base font-bold text-slate-800">{viewingFlyer.title}</h3>
              <button
                onClick={() => setViewingFlyer(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-auto max-h-[75vh] w-full flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={viewingFlyer.image}
                alt={viewingFlyer.title}
                className="max-w-full max-h-full object-contain rounded-xl"
              />
            </div>
            <div className="w-full pt-3 border-t border-slate-100 flex items-center justify-end gap-3 mt-3 px-2">
              <a
                href={viewingFlyer.image}
                download={`${viewingFlyer.id}.png`}
                className="inline-flex items-center gap-1.5 bg-[#005AA9] hover:bg-[#003B73] text-white px-4 py-2 rounded-xl text-xs font-bold shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>Download Flyer</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
