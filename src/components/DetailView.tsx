/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { FishSpecimen, FishStatus, formatRupiah } from "../types";

interface DetailViewProps {
  fish: FishSpecimen;
  allSpecimens: FishSpecimen[];
  onSelectFish: (slug: string) => void;
  onBackToGallery: () => void;
  onAcquire: (id: string, buyerName: string, buyerEmail: string, buyerNote: string) => void;
}

export default function DetailView({
  fish,
  allSpecimens,
  onSelectFish,
  onBackToGallery,
  onAcquire
}: DetailViewProps) {
  const [activeImage, setActiveImage] = useState<string>(fish.imageCover);
  const [isAcquireModalOpen, setIsAcquireModalOpen] = useState(false);
  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [buyerNote, setBuyerNote] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Sync active image when specimen changes
  useEffect(() => {
    setActiveImage(fish.imageCover);
    setIsSubmitted(false);
    setBuyerName("");
    setBuyerEmail("");
    setBuyerNote("");
  }, [fish]);

  // Compute counterparts of the same Type/Strain or fallback to other available fish
  const counterparts = allSpecimens
    .filter((f) => f.id !== fish.id)
    .sort((a, b) => {
      // Prioritize same strain type
      if (a.type === fish.type && b.type !== fish.type) return -1;
      if (a.type !== fish.type && b.type === fish.type) return 1;
      return 0;
    })
    .slice(0, 3);

  const handleAcquireSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName || !buyerEmail) return;

    onAcquire(fish.id, buyerName, buyerEmail, buyerNote);
    setIsSubmitted(true);
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full max-w-container-max mx-auto px-6 md:px-12 py-12 relative z-10">
      {/* Back to collection navigation link */}
      <button
        onClick={onBackToGallery}
        className="flex items-center gap-2 text-on-surface-variant hover:text-electric-blue transition-colors font-label-caps text-xs uppercase tracking-widest cursor-pointer focus:outline-none mb-8 mt-6"
      >
        <span className="material-symbols-outlined text-sm">arrow_back</span>
        Back to Collection
      </button>

      {/* Main Specimen Details Frame */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
        {/* Left Column: Cover Preview + Thumbnails (8 spans) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden border border-surface-container-highest bg-black relative shadow-2xl">
            <img
              src={activeImage}
              alt={fish.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Thumbnails strip */}
          {fish.galleryImages && fish.galleryImages.length > 0 && (
            <div className="flex gap-4 overflow-x-auto py-2">
              {fish.galleryImages.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(imgUrl)}
                  className={`w-24 h-16 sm:w-32 sm:h-20 rounded-xl overflow-hidden bg-black flex-shrink-0 border transition-all cursor-pointer focus:outline-none ${
                    activeImage === imgUrl ? "border-electric-blue scale-102" : "border-surface-container-highest opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${fish.name} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Bento-Style Specifications Matrix (4 spans) */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          <div>
            <div className="flex items-center justify-between gap-4 mb-2">
              <span className="font-mono text-sm text-on-surface-variant uppercase tracking-wider font-semibold">
                {fish.id}
              </span>
              <span
                className={`inline-flex items-center px-3 py-1 bg-deep-void/70 backdrop-blur-md rounded border text-xs font-label-caps tracking-widest uppercase ${
                  fish.status === FishStatus.Available
                    ? "border-electric-blue/40 text-electric-blue"
                    : fish.status === FishStatus.Sold
                    ? "border-surface-container-highest text-on-surface-variant/80"
                    : "border-vibrant-magenta/40 text-vibrant-magenta"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                    fish.status === FishStatus.Available
                      ? "bg-electric-blue shadow-[0_0_8px_rgba(14,165,233,0.8)]"
                      : fish.status === FishStatus.Sold
                      ? "bg-on-surface-variant/50"
                      : "bg-vibrant-magenta shadow-[0_0_8px_rgba(244,114,182,0.8)]"
                  }`}
                ></span>
                {fish.status}
              </span>
            </div>

            <h1 className="font-headline-lg text-4xl sm:text-5xl text-ivory-white font-medium mb-3">
              {fish.name}
            </h1>
            <p className="font-body-md text-base text-on-surface-variant leading-relaxed mb-6">
              {fish.description}
            </p>
          </div>

          {/* Bento-style Specifications Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-surface-slate/40 border border-surface-container-highest p-4 rounded-xl flex flex-col justify-between">
              <span className="font-label-caps text-[10px] text-on-surface-variant tracking-wider uppercase">
                TYPE / CLASS
              </span>
              <span className="font-body-md text-base text-ivory-white mt-1 font-semibold">
                {fish.type}
              </span>
            </div>
            <div className="bg-surface-slate/40 border border-surface-container-highest p-4 rounded-xl flex flex-col justify-between">
              <span className="font-label-caps text-[10px] text-on-surface-variant tracking-wider uppercase">
                COLOR MATRIX
              </span>
              <span className="font-body-md text-base text-ivory-white mt-1 font-semibold line-clamp-1">
                {fish.color}
              </span>
            </div>
            <div className="bg-surface-slate/40 border border-surface-container-highest p-4 rounded-xl flex flex-col justify-between">
              <span className="font-label-caps text-[10px] text-on-surface-variant tracking-wider uppercase">
                GENDER
              </span>
              <span className="font-body-md text-base text-ivory-white mt-1 font-semibold">
                {fish.gender}
              </span>
            </div>
            <div className="bg-surface-slate/40 border border-surface-container-highest p-4 rounded-xl flex flex-col justify-between">
              <span className="font-label-caps text-[10px] text-on-surface-variant tracking-wider uppercase">
                AGE CYCLE
              </span>
              <span className="font-body-md text-base text-ivory-white mt-1 font-semibold">
                {fish.age}
              </span>
            </div>
          </div>

          {/* Temperament & Health Segment */}
          <div className="bg-surface-slate/40 border border-surface-container-highest p-6 rounded-xl space-y-4">
            <h3 className="font-headline-md text-lg text-ivory-white border-b border-surface-container-highest/60 pb-2">
              Temperament & Health Profile
            </h3>
            <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
              {fish.temperamentAndHealth}
            </p>
          </div>

          {/* Main Action Call or Value */}
          <div className="pt-4 flex items-center justify-between gap-6">
            <div className="flex flex-col">
              <span className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-widest mb-0.5">
                Acquisition Value
              </span>
              <span className="font-display-lg text-3xl text-ivory-white font-semibold">
                {formatRupiah(fish.price)}
              </span>
            </div>

            {fish.status === FishStatus.Available ? (
              <button
                onClick={() => setIsAcquireModalOpen(true)}
                className="flex-grow bg-ivory-white hover:bg-electric-blue hover:text-ivory-white text-deep-void px-6 py-4 rounded-xl font-label-caps text-xs tracking-widest uppercase transition-all duration-300 shadow-lg active:scale-95 cursor-pointer"
              >
                ACQUIRE SPECIMEN
              </button>
            ) : (
              <button
                disabled
                className="flex-grow bg-surface-container-highest text-on-surface-variant/40 border border-surface-container-highest px-6 py-4 rounded-xl font-label-caps text-xs tracking-widest uppercase cursor-not-allowed"
              >
                SPECIMEN COMMITTED
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Part: Curated Counterparts RELATED Grid */}
      <section className="border-t border-surface-container-highest/60 pt-20">
        <h2 className="font-headline-lg text-2xl md:text-3xl text-ivory-white mb-8">
          Curated Counterparts
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {counterparts.map((otherFish) => (
            <div
              key={otherFish.id}
              onClick={() => {
                onSelectFish(otherFish.slug);
                handleBackToTop();
              }}
              className="group cursor-pointer bg-surface-slate/20 hover:bg-surface-slate/40 border border-surface-container-highest rounded-xl p-4 transition-all duration-500 hover:border-electric-blue"
            >
              <div className="aspect-[4/3] rounded-lg overflow-hidden mb-4 relative bg-black">
                <img
                  src={otherFish.imageCover}
                  alt={otherFish.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h3 className="font-headline-md text-xl text-ivory-white group-hover:text-electric-blue transition-colors mb-1">
                    {otherFish.name}
                  </h3>
                  <p className="font-body-md text-xs text-on-surface-variant">
                    {otherFish.type} • {otherFish.color}
                  </p>
                </div>
                <div className="font-mono text-xs text-on-surface-variant font-semibold">
                  {otherFish.status === FishStatus.Sold ? "SOLD" : formatRupiah(otherFish.price)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Acquisition Request Modal */}
      {isAcquireModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => {
              setIsAcquireModalOpen(false);
              setIsSubmitted(false);
            }}
            className="absolute inset-0 bg-deep-void/90 backdrop-blur-sm cursor-pointer"
          ></div>

          <div className="relative w-full max-w-lg bg-surface-slate border border-surface-container-highest rounded-2xl p-6 md:p-8 shadow-2xl z-10 overflow-hidden">
            {!isSubmitted ? (
              <form onSubmit={handleAcquireSubmit} className="space-y-6">
                <div className="flex justify-between items-center border-b border-surface-container-highest pb-4">
                  <div>
                    <h3 className="font-headline-md text-2xl text-ivory-white">Acquisition Inquiry</h3>
                    <p className="font-body-md text-xs text-on-surface-variant mt-1">
                      Initiate premium transit setup for <strong className="text-electric-blue">{fish.name}</strong> (#{fish.id}).
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsAcquireModalOpen(false)}
                    className="text-on-surface-variant hover:text-ivory-white cursor-pointer"
                  >
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-wider mb-1.5 font-bold">
                      Your Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="e.g. Jean-Luc Picard"
                      className="w-full bg-deep-void border border-surface-container-highest rounded-lg px-4 py-3 text-sm text-on-surface placeholder-on-surface-variant/40 focus:border-electric-blue outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-wider mb-1.5 font-bold">
                      Your Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder="e.g. picard@starfleet.org"
                      className="w-full bg-deep-void border border-surface-container-highest rounded-lg px-4 py-3 text-sm text-on-surface placeholder-on-surface-variant/40 focus:border-electric-blue outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-wider mb-1.5 font-bold">
                      Special Shipping or Care requests
                    </label>
                    <textarea
                      rows={3}
                      value={buyerNote}
                      onChange={(e) => setBuyerNote(e.target.value)}
                      placeholder="e.g. Please double bag and include temperature packs for cool weather transit..."
                      className="w-full bg-deep-void border border-surface-container-highest rounded-lg px-4 py-3 text-sm text-on-surface placeholder-on-surface-variant/40 focus:border-electric-blue outline-none resize-none"
                    />
                  </div>
                </div>

                <div className="flex gap-4 pt-4 border-t border-surface-container-highest">
                  <button
                    type="button"
                    onClick={() => setIsAcquireModalOpen(false)}
                    className="w-1/2 border border-surface-container-highest text-on-surface font-label-caps text-xs py-3 rounded-lg hover:bg-surface-container cursor-pointer transition-colors"
                  >
                    CANCEL
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 bg-ivory-white text-deep-void font-label-caps text-xs py-3 rounded-lg hover:bg-electric-blue hover:text-ivory-white cursor-pointer transition-colors font-bold"
                  >
                    SUBMIT REQUEST
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-8 space-y-6">
                <span className="material-symbols-outlined text-6xl text-electric-blue animate-bounce">
                  check_circle
                </span>
                <h3 className="font-headline-md text-3xl text-ivory-white">Inquiry Submitted!</h3>
                <p className="font-body-md text-sm text-on-surface-variant max-w-sm mx-auto leading-relaxed">
                  Congratulations, <strong className="text-ivory-white">{buyerName}</strong>! We have flagged <strong className="text-ivory-white">{fish.name}</strong> as locked for acquisition pending your payment clearing. A curated shipping receipt has been dispatched to <span className="text-electric-blue font-medium">{buyerEmail}</span>.
                </p>

                <div className="bg-deep-void p-4 rounded-xl border border-surface-container-highest text-left max-w-sm mx-auto">
                  <p className="font-mono text-xs text-on-surface-variant">TRANSIT LOCK ID: #TRN-{Math.floor(1000 + Math.random() * 9000)}</p>
                  <p className="font-mono text-xs text-on-surface-variant mt-1">STATUS: SOLD - PENDING ROUTING</p>
                </div>

                <button
                  onClick={() => {
                    setIsAcquireModalOpen(false);
                    setIsSubmitted(false);
                  }}
                  className="bg-ivory-white text-deep-void px-6 py-2.5 rounded-lg font-label-caps text-xs tracking-wider uppercase hover:bg-surface-slate hover:text-ivory-white transition-colors cursor-pointer"
                >
                  Return to Specimen
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
