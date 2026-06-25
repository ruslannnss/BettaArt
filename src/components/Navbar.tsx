/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";

interface NavbarProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  onSearch: (query: string) => void;
  curatorAvatar: string;
}

export default function Navbar({ currentTab, onTabChange, onSearch, curatorAvatar }: NavbarProps) {
  const [searchValue, setSearchValue] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchValue);
    onTabChange("gallery");
  };

  return (
    <nav className="fixed top-0 left-0 w-full h-20 z-50 flex justify-between items-center px-6 md:px-12 bg-deep-void/80 backdrop-blur-xl border-b border-surface-container-highest transition-all duration-300">
      {/* Brand Logo */}
      <div className="flex-shrink-0">
        <button
          onClick={() => onTabChange("home")}
          className="font-display-lg text-2xl md:text-3xl text-ivory-white tracking-tight hover:opacity-80 transition-opacity cursor-pointer focus:outline-none"
        >
          BettaArt Gallery
        </button>
      </div>

      {/* Navigation Links (Desktop) */}
      <div className="hidden md:flex items-center gap-8">
        <button
          onClick={() => onTabChange("gallery")}
          className={`font-body-md text-base px-3 py-1.5 rounded-lg transition-all duration-300 scale-102 active:scale-95 cursor-pointer focus:outline-none ${
            currentTab === "gallery"
              ? "text-primary font-bold border-b-2 border-electric-blue text-ivory-white"
              : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest/50"
          }`}
        >
          Gallery
        </button>
        <button
          onClick={() => {
            onTabChange("home");
            setTimeout(() => {
              document.getElementById("curated-collections-section")?.scrollIntoView({ behavior: "smooth" });
            }, 100);
          }}
          className={`font-body-md text-base px-3 py-1.5 rounded-lg transition-all duration-300 scale-102 active:scale-95 cursor-pointer focus:outline-none ${
            currentTab === "categories"
              ? "text-primary font-bold border-b-2 border-electric-blue text-ivory-white"
              : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest/50"
          }`}
        >
          Categories
        </button>
        <button
          onClick={() => onTabChange("admin")}
          className={`font-body-md text-base px-3 py-1.5 rounded-lg transition-all duration-300 scale-102 active:scale-95 cursor-pointer focus:outline-none ${
            currentTab === "admin"
              ? "text-primary font-bold border-b-2 border-electric-blue text-ivory-white"
              : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest/50"
          }`}
        >
          Admin
        </button>
      </div>

      {/* Search Bar & Trailing Actions */}
      <div className="flex items-center gap-4">
        {/* Search Input (Desktop) */}
        <form
          onSubmit={handleSearchSubmit}
          className="hidden lg:flex items-center bg-surface-container-highest/30 rounded-full px-4 py-2 border border-surface-container-highest focus-within:border-electric-blue transition-colors"
        >
          <span className="material-symbols-outlined text-on-surface-variant mr-2 text-xl pointer-events-none select-none">
            search
          </span>
          <input
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Search collection..."
            className="bg-transparent border-none outline-none focus:ring-0 text-base font-body-md text-on-surface placeholder-on-surface-variant/50 w-44 xl:w-56"
          />
        </form>

        {/* Small Search Button (Mobile/Tablet) */}
        <button
          onClick={() => {
            onTabChange("gallery");
            setTimeout(() => {
              document.getElementById("gallery-search-input")?.focus();
            }, 150);
          }}
          className="lg:hidden text-primary hover:bg-surface-container-highest/50 p-2 rounded-full transition-all duration-300 scale-102 active:scale-95 cursor-pointer"
          aria-label="Search Collection"
        >
          <span className="material-symbols-outlined text-xl">search</span>
        </button>

        {/* Account Button with Avatar */}
        <button
          onClick={() => onTabChange("admin")}
          className={`flex items-center justify-center p-0.5 rounded-full transition-all duration-300 scale-102 active:scale-95 cursor-pointer focus:outline-none border-2 ${
            currentTab === "admin"
              ? "border-electric-blue shadow-[0_0_8px_rgba(14,165,233,0.5)]"
              : "border-transparent hover:border-surface-container-highest"
          }`}
          aria-label="Admin Portal"
        >
          <img
            src={curatorAvatar}
            alt="Curator Avatar"
            className="w-8 h-8 rounded-full object-cover"
            referrerPolicy="no-referrer"
          />
        </button>
      </div>
    </nav>
  );
}
