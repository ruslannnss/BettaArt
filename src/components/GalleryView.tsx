/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { FishSpecimen, FishType, FishStatus, formatRupiah } from "../types";

interface GalleryViewProps {
  specimens: FishSpecimen[];
  onSelectFish: (slug: string) => void;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function GalleryView({
  specimens,
  onSelectFish,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange
}: GalleryViewProps) {
  // Local Filter States
  const [selectedColor, setSelectedColor] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [visibleCount, setVisibleCount] = useState<number>(6);

  // Dropdown states
  const [openDropdown, setOpenDropdown] = useState<"type" | "color" | "status" | null>(null);

  // Available Filter Options
  const colors = useMemo(() => {
    const list = new Set<string>();
    specimens.forEach((f) => {
      // Split by slash/comma if we want, but simple extract is fine
      if (f.color.includes("/")) {
        f.color.split("/").forEach(part => list.add(part.trim()));
      } else if (f.color.includes("(")) {
        list.add(f.color.split("(")[0].trim());
      } else {
        list.add(f.color);
      }
    });
    return Array.from(list);
  }, [specimens]);

  // Filter Specimens
  const filteredSpecimens = useMemo(() => {
    return specimens.filter((fish) => {
      // 1. Search Query
      const matchesSearch =
        fish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        fish.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        fish.color.toLowerCase().includes(searchQuery.toLowerCase()) ||
        fish.id.toLowerCase().includes(searchQuery.toLowerCase());

      // 2. Type/Category Filter
      const matchesCategory =
        selectedCategory === "all" ||
        fish.type.toLowerCase() === selectedCategory.toLowerCase();

      // 3. Color Filter
      const matchesColor =
        selectedColor === "all" ||
        fish.color.toLowerCase().includes(selectedColor.toLowerCase());

      // 4. Status Filter
      const matchesStatus =
        selectedStatus === "all" ||
        (selectedStatus === "available" && fish.status === FishStatus.Available) ||
        (selectedStatus === "sold" && fish.status === FishStatus.Sold) ||
        (selectedStatus === "archived" && fish.status === FishStatus.Archived);

      return matchesSearch && matchesCategory && matchesColor && matchesStatus;
    });
  }, [specimens, searchQuery, selectedCategory, selectedColor, selectedStatus]);

  const handleDropdownToggle = (type: "type" | "color" | "status") => {
    setOpenDropdown(openDropdown === type ? null : type);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  return (
    <div className="w-full max-w-container-max mx-auto px-6 md:px-12 py-12 relative z-10" id="gallery-header">
      {/* Header */}
      <header className="mb-12 max-w-2xl mt-8">
        <h1 className="font-display-lg text-4xl sm:text-5xl md:text-6xl text-ivory-white mb-4">
          The Collection
        </h1>
        <p className="font-body-lg text-base md:text-lg text-on-surface-variant leading-relaxed">
          Explore our curated selection of living art. Each specimen is ethically raised, meticulously photographed, and uniquely distinct.
        </p>
      </header>

      {/* Interactive Filters Bar */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 border-t border-b border-surface-container-highest py-6">
        <div className="flex flex-wrap items-center gap-4 relative">
          <span className="font-label-caps text-xs text-on-surface-variant uppercase tracking-widest">
            Filter by:
          </span>

          {/* Strain Type Filter */}
          <div className="relative">
            <button
              onClick={() => handleDropdownToggle("type")}
              className="flex items-center gap-2 px-4 py-2 bg-surface-slate/60 hover:bg-surface-slate rounded-full border border-surface-container-highest hover:border-outline transition-colors text-on-surface font-metadata text-xs cursor-pointer focus:outline-none"
            >
              <span>Strain: {selectedCategory === "all" ? "All Types" : selectedCategory}</span>
              <span className="material-symbols-outlined text-sm font-bold">expand_more</span>
            </button>
            {openDropdown === "type" && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-surface-slate border border-surface-container-highest rounded-xl shadow-2xl z-20 overflow-hidden">
                <button
                  onClick={() => {
                    onSelectCategory("all");
                    setOpenDropdown(null);
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm hover:bg-surface-container transition-colors cursor-pointer ${
                    selectedCategory === "all" ? "text-electric-blue font-bold" : "text-on-surface"
                  }`}
                >
                  All Types
                </button>
                {Object.values(FishType).map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      onSelectCategory(type);
                      setOpenDropdown(null);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm hover:bg-surface-container transition-colors cursor-pointer ${
                      selectedCategory.toLowerCase() === type.toLowerCase()
                        ? "text-electric-blue font-bold"
                        : "text-on-surface"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Primary Color Filter */}
          <div className="relative">
            <button
              onClick={() => handleDropdownToggle("color")}
              className="flex items-center gap-2 px-4 py-2 bg-surface-slate/60 hover:bg-surface-slate rounded-full border border-surface-container-highest hover:border-outline transition-colors text-on-surface font-metadata text-xs cursor-pointer focus:outline-none"
            >
              <span>Color: {selectedColor === "all" ? "All Colors" : selectedColor}</span>
              <span className="material-symbols-outlined text-sm font-bold">expand_more</span>
            </button>
            {openDropdown === "color" && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-surface-slate border border-surface-container-highest rounded-xl shadow-2xl z-20 overflow-hidden max-h-60 overflow-y-auto">
                <button
                  onClick={() => {
                    setSelectedColor("all");
                    setOpenDropdown(null);
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm hover:bg-surface-container transition-colors cursor-pointer ${
                    selectedColor === "all" ? "text-electric-blue font-bold" : "text-on-surface"
                  }`}
                >
                  All Colors
                </button>
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => {
                      setSelectedColor(color);
                      setOpenDropdown(null);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm hover:bg-surface-container transition-colors cursor-pointer ${
                      selectedColor.toLowerCase() === color.toLowerCase()
                        ? "text-electric-blue font-bold"
                        : "text-on-surface"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Availability Filter */}
          <div className="relative">
            <button
              onClick={() => handleDropdownToggle("status")}
              className="flex items-center gap-2 px-4 py-2 bg-surface-slate/60 hover:bg-surface-slate rounded-full border border-surface-container-highest hover:border-outline transition-colors text-on-surface font-metadata text-xs cursor-pointer focus:outline-none"
            >
              <span>Availability: {selectedStatus === "all" ? "All Stock" : selectedStatus.toUpperCase()}</span>
              <span className="material-symbols-outlined text-sm font-bold">expand_more</span>
            </button>
            {openDropdown === "status" && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-surface-slate border border-surface-container-highest rounded-xl shadow-2xl z-20 overflow-hidden">
                <button
                  onClick={() => {
                    setSelectedStatus("all");
                    setOpenDropdown(null);
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm hover:bg-surface-container transition-colors cursor-pointer ${
                    selectedStatus === "all" ? "text-electric-blue font-bold" : "text-on-surface"
                  }`}
                >
                  All Stock
                </button>
                <button
                  onClick={() => {
                    setSelectedStatus("available");
                    setOpenDropdown(null);
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm hover:bg-surface-container transition-colors cursor-pointer ${
                    selectedStatus === "available" ? "text-electric-blue font-bold" : "text-on-surface"
                  }`}
                >
                  Available
                </button>
                <button
                  onClick={() => {
                    setSelectedStatus("sold");
                    setOpenDropdown(null);
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm hover:bg-surface-container transition-colors cursor-pointer ${
                    selectedStatus === "sold" ? "text-electric-blue font-bold" : "text-on-surface"
                  }`}
                >
                  Sold
                </button>
                <button
                  onClick={() => {
                    setSelectedStatus("archived");
                    setOpenDropdown(null);
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm hover:bg-surface-container transition-colors cursor-pointer ${
                    selectedStatus === "archived" ? "text-electric-blue font-bold" : "text-on-surface"
                  }`}
                >
                  Archived
                </button>
              </div>
            )}
          </div>

          {/* Reset Filters Option if any active */}
          {(selectedCategory !== "all" || selectedColor !== "all" || selectedStatus !== "all" || searchQuery !== "") && (
            <button
              onClick={() => {
                onSelectCategory("all");
                setSelectedColor("all");
                setSelectedStatus("all");
                onSearchChange("");
              }}
              className="text-xs text-on-surface-variant hover:text-electric-blue transition-colors flex items-center gap-1 font-label-caps cursor-pointer focus:outline-none ml-2"
            >
              <span className="material-symbols-outlined text-sm">restart_alt</span>
              Reset
            </button>
          )}
        </div>

        {/* Counter and Grid/List Toggles */}
        <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-6 text-on-surface-variant font-metadata text-sm border-t md:border-t-0 border-surface-container-highest/50 pt-4 md:pt-0">
          <span>{filteredSpecimens.length} Specimens found</span>
          <div className="flex items-center gap-2 border-l border-surface-container-highest pl-4">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded hover:text-electric-blue transition-colors cursor-pointer focus:outline-none ${
                viewMode === "grid" ? "text-electric-blue bg-surface-slate" : "text-on-surface-variant"
              }`}
              title="Grid View"
            >
              <span className="material-symbols-outlined text-xl">grid_view</span>
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded hover:text-electric-blue transition-colors cursor-pointer focus:outline-none ${
                viewMode === "list" ? "text-electric-blue bg-surface-slate" : "text-on-surface-variant"
              }`}
              title="List View"
            >
              <span className="material-symbols-outlined text-xl">view_list</span>
            </button>
          </div>
        </div>
      </section>

      {/* Dynamic Search Bar (In-Gallery) */}
      <div className="mb-8 block max-w-md">
        <div className="relative flex items-center bg-surface-slate/30 rounded-xl px-4 py-3 border border-surface-container-highest focus-within:border-electric-blue transition-all">
          <span className="material-symbols-outlined text-on-surface-variant mr-3">search</span>
          <input
            id="gallery-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Type name, type or ID to search..."
            className="bg-transparent border-none outline-none focus:ring-0 text-base font-body-md text-on-surface placeholder-on-surface-variant/50 w-full"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange("")}
              className="text-on-surface-variant hover:text-ivory-white transition-colors cursor-pointer focus:outline-none"
            >
              <span className="material-symbols-outlined text-base">close</span>
            </button>
          )}
        </div>
      </div>

      {/* Empty State */}
      {filteredSpecimens.length === 0 && (
        <div className="w-full text-center py-20 border border-dashed border-surface-container-highest rounded-2xl bg-surface-slate/10">
          <span className="material-symbols-outlined text-5xl text-on-surface-variant/40 mb-4 select-none">
            database_off
          </span>
          <h3 className="font-headline-md text-xl text-ivory-white mb-2">No Specimens Found</h3>
          <p className="font-body-md text-on-surface-variant max-w-sm mx-auto">
            Try adjusting your search terms or clearing some of the filters to view other premium Betta lines.
          </p>
          <button
            onClick={() => {
              onSelectCategory("all");
              setSelectedColor("all");
              setSelectedStatus("all");
              onSearchChange("");
            }}
            className="mt-6 bg-ivory-white text-deep-void px-6 py-2 rounded-lg font-label-caps text-xs tracking-wider uppercase hover:bg-surface-slate hover:text-ivory-white transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Specimens List/Grid */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSpecimens.slice(0, visibleCount).map((fish) => {
            const isSold = fish.status === FishStatus.Sold;
            return (
              <article
                key={fish.id}
                onClick={() => onSelectFish(fish.slug)}
                className={`group bg-surface-slate rounded-xl overflow-hidden border border-surface-container-highest hover:border-electric-blue hover:scale-102 transition-all duration-500 cursor-pointer flex flex-col h-full ${
                  isSold ? "opacity-75 hover:opacity-100" : ""
                }`}
              >
                {/* Image block */}
                <div className="aspect-square w-full overflow-hidden relative bg-black">
                  <img
                    src={fish.imageCover}
                    alt={fish.name}
                    className={`w-full h-full object-cover group-hover:scale-105 transition-all duration-700 ${
                      isSold ? "grayscale opacity-65 group-hover:grayscale-0 group-hover:opacity-100" : "opacity-90 group-hover:opacity-100"
                    }`}
                    referrerPolicy="no-referrer"
                  />

                  {/* Top Status Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-deep-void/70 backdrop-blur-md rounded border border-surface-container-highest flex items-center">
                    <div
                      className={`w-2 h-2 rounded-full mr-2 ${
                        fish.status === FishStatus.Available
                          ? "bg-electric-blue shadow-[0_0_8px_rgba(14,165,233,0.8)]"
                          : fish.status === FishStatus.Sold
                          ? "bg-on-surface-variant/75"
                          : "bg-vibrant-magenta shadow-[0_0_8px_rgba(244,114,182,0.8)]"
                      }`}
                    ></div>
                    <span className="font-label-caps text-[10px] text-on-surface uppercase tracking-widest">
                      {fish.status}
                    </span>
                  </div>
                </div>

                {/* Information Block */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-display-lg text-2xl text-ivory-white mb-1 group-hover:text-electric-blue transition-colors">
                    {fish.name}
                  </h3>
                  <p className="font-body-md text-sm text-on-surface-variant mb-4">
                    {fish.type} • {fish.color}
                  </p>

                  <div className="mt-auto pt-4 border-t border-surface-container-highest flex justify-between items-center">
                    <span className="font-metadata text-base text-on-surface font-semibold">
                      {isSold ? (
                        <span className="text-on-surface-variant line-through text-xs font-normal">
                          {formatRupiah(fish.price)}
                        </span>
                      ) : (
                        formatRupiah(fish.price)
                      )}
                    </span>
                    {isSold ? (
                      <span className="font-label-caps text-[10px] text-on-surface-variant/80 uppercase tracking-wider">
                        Private Collection
                      </span>
                    ) : (
                      <span className="material-symbols-outlined text-primary group-hover:translate-x-1.5 transition-transform text-lg">
                        arrow_forward
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        /* LIST VIEW */
        <div className="flex flex-col gap-4">
          {filteredSpecimens.slice(0, visibleCount).map((fish) => {
            const isSold = fish.status === FishStatus.Sold;
            return (
              <article
                key={fish.id}
                onClick={() => onSelectFish(fish.slug)}
                className="group bg-surface-slate rounded-xl overflow-hidden border border-surface-container-highest hover:border-electric-blue hover:scale-[1.005] transition-all duration-300 cursor-pointer flex flex-col sm:flex-row p-4 gap-6 items-center"
              >
                {/* Thumbnail Image */}
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-lg overflow-hidden bg-black flex-shrink-0">
                  <img
                    src={fish.imageCover}
                    alt={fish.name}
                    className={`w-full h-full object-cover group-hover:scale-105 transition-all duration-700 ${
                      isSold ? "grayscale" : ""
                    }`}
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Details */}
                <div className="flex-grow text-center sm:text-left">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1 justify-center sm:justify-start">
                    <h3 className="font-display-lg text-xl md:text-2xl text-ivory-white font-medium group-hover:text-electric-blue transition-colors">
                      {fish.name}
                    </h3>
                    <span className="font-mono text-xs text-on-surface-variant">#{fish.id}</span>
                  </div>
                  <p className="font-body-md text-sm text-on-surface-variant mb-2">
                    {fish.type} • {fish.color} • {fish.gender} • {fish.age}
                  </p>
                  <p className="font-body-md text-xs text-on-surface-variant/75 line-clamp-1 max-w-2xl">
                    {fish.description}
                  </p>
                </div>

                {/* Right specs / Price & actions */}
                <div className="flex-shrink-0 flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-4 w-full sm:w-auto border-t sm:border-t-0 border-surface-container-highest/60 pt-3 sm:pt-0">
                  <div className="text-left sm:text-right">
                    <div className="font-label-caps text-xs tracking-wider text-on-surface-variant uppercase mb-0.5">
                      {fish.status}
                    </div>
                    <div className="font-metadata text-base text-on-surface font-semibold">
                      {isSold ? (
                        <span className="text-on-surface-variant line-through text-xs font-normal">
                          {formatRupiah(fish.price)}
                        </span>
                      ) : (
                        formatRupiah(fish.price)
                      )}
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-primary group-hover:translate-x-1.5 transition-transform text-xl">
                    arrow_forward
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Load More Archives Button */}
      {filteredSpecimens.length > visibleCount && (
        <div className="mt-16 flex justify-center">
          <button
            onClick={handleLoadMore}
            className="px-8 py-4 bg-ivory-white text-deep-void font-label-caps text-xs uppercase tracking-widest rounded-lg hover:bg-surface-slate hover:text-ivory-white transition-all duration-300 cursor-pointer active:scale-95"
          >
            Load More Archives
          </button>
        </div>
      )}
    </div>
  );
}
