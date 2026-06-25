/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomeView from "./components/HomeView";
import GalleryView from "./components/GalleryView";
import DetailView from "./components/DetailView";
import AdminView from "./components/AdminView";
import { FishSpecimen, FishStatus, ActivityLog } from "./types";
import { INITIAL_FISH_SPECIMENS, INITIAL_ACTIVITY_LOGS } from "./data";

export default function App() {
  // Virtual Routing / State
  const [currentTab, setCurrentTab] = useState<string>("home");
  const [selectedFishSlug, setSelectedFishSlug] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Load and statefully persist core collections and logs via localStorage
  const [specimens, setSpecimens] = useState<FishSpecimen[]>(() => {
    try {
      const saved = localStorage.getItem("betta_specimens");
      return saved ? JSON.parse(saved) : INITIAL_FISH_SPECIMENS;
    } catch {
      return INITIAL_FISH_SPECIMENS;
    }
  });

  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(() => {
    try {
      const saved = localStorage.getItem("betta_activity_logs");
      return saved ? JSON.parse(saved) : INITIAL_ACTIVITY_LOGS;
    } catch {
      return INITIAL_ACTIVITY_LOGS;
    }
  });

  // Load and statefully persist curator profile via localStorage
  const [curatorProfile, setCuratorProfile] = useState<{name: string, email: string, avatar: string}>(() => {
    try {
      const saved = localStorage.getItem("betta_curator_profile");
      return saved ? JSON.parse(saved) : {
        name: "Ruslan Nanding",
        email: "ruslannanding@gmail.com",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
      };
    } catch {
      return {
        name: "Ruslan Nanding",
        email: "ruslannanding@gmail.com",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
      };
    }
  });

  // Sync state changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("betta_specimens", JSON.stringify(specimens));
    } catch (e) {
      console.error("Failed to write specimens to localStorage:", e);
    }
  }, [specimens]);

  useEffect(() => {
    try {
      localStorage.setItem("betta_activity_logs", JSON.stringify(activityLogs));
    } catch (e) {
      console.error("Failed to write activity logs to localStorage:", e);
    }
  }, [activityLogs]);

  useEffect(() => {
    try {
      localStorage.setItem("betta_curator_profile", JSON.stringify(curatorProfile));
    } catch (e) {
      console.error("Failed to write curator profile to localStorage:", e);
    }
  }, [curatorProfile]);

  // Scroll to top on tab transitions
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentTab]);

  // Activity logger helper
  const handleLogActivity = (
    title: string,
    description: string,
    icon: "add_circle" | "shopping_bag" | "edit" | "delete"
  ) => {
    const newLog: ActivityLog = {
      id: `act-${Date.now()}`,
      title,
      description,
      time: "Just Now",
      icon
    };
    setActivityLogs((prev) => [newLog, ...prev]);
  };

  // Click specimen action handler (navigates to DetailView)
  const handleSelectFish = (slug: string) => {
    setSelectedFishSlug(slug);
    setCurrentTab("detail");
  };

  // Add fish specimen handler
  const handleAddFish = (newFish: FishSpecimen) => {
    setSpecimens((prev) => [newFish, ...prev]);
  };

  // Update/Edit fish specimen handler
  const handleUpdateFish = (updatedFish: FishSpecimen) => {
    setSpecimens((prev) =>
      prev.map((fish) => (fish.id === updatedFish.id ? updatedFish : fish))
    );
  };

  // Delete fish specimen handler
  const handleDeleteFish = (id: string) => {
    setSpecimens((prev) => prev.filter((fish) => fish.id !== id));
  };

  // Acquisition request trigger (locks status, appends logs, saves state)
  const handleAcquireSpecimen = (
    id: string,
    buyerName: string,
    buyerEmail: string,
    buyerNote: string
  ) => {
    // 1. Update status to SOLD
    setSpecimens((prev) =>
      prev.map((fish) => {
        if (fish.id === id) {
          return { ...fish, status: FishStatus.Sold };
        }
        return fish;
      })
    );

    // 2. Find fish name for log description
    const fishName = specimens.find((f) => f.id === id)?.name || "Specimen";

    // 3. Append to system activity logs
    handleLogActivity(
      "Acquisition Completed",
      `Subject #${id} (${fishName}) transferred to ${buyerName}. Email: ${buyerEmail}.`,
      "shopping_bag"
    );
  };

  // Dynamic selected fish model lookup
  const selectedFish = specimens.find((f) => f.slug === selectedFishSlug);

  return (
    <div className="min-h-screen bg-deep-void text-on-surface flex flex-col relative overflow-hidden">
      {/* Decorative Atmospheric Glow Orbs */}
      <div className="absolute top-[-10%] left-[-20%] w-[60vw] h-[60vw] rounded-full bg-electric-blue/10 blur-[150px] pointer-events-none select-none z-0"></div>
      <div className="absolute bottom-[-10%] right-[-20%] w-[50vw] h-[50vw] rounded-full bg-vibrant-magenta/5 blur-[150px] pointer-events-none select-none z-0"></div>

      {/* Top Navbar */}
      <Navbar
        currentTab={currentTab}
        onTabChange={(tab) => {
          setCurrentTab(tab);
          if (tab !== "gallery") {
            setSearchQuery("");
            setSelectedCategory("all");
          }
        }}
        onSearch={setSearchQuery}
        curatorAvatar={curatorProfile.avatar}
      />

      {/* Main Container padding to clear the 20-rem fixed navbar */}
      <div className="flex-1 pt-20 relative z-10 flex flex-col">
        {currentTab === "home" && (
          <HomeView
            specimens={specimens}
            onSelectFish={handleSelectFish}
            onTabChange={setCurrentTab}
            onSelectCategory={setSelectedCategory}
          />
        )}

        {currentTab === "gallery" && (
          <GalleryView
            specimens={specimens}
            onSelectFish={handleSelectFish}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        )}

        {currentTab === "detail" && selectedFish && (
          <DetailView
            fish={selectedFish}
            allSpecimens={specimens}
            onSelectFish={handleSelectFish}
            onBackToGallery={() => setCurrentTab("gallery")}
            onAcquire={handleAcquireSpecimen}
          />
        )}

        {currentTab === "admin" && (
          <AdminView
            specimens={specimens}
            activityLogs={activityLogs}
            onAddFish={handleAddFish}
            onUpdateFish={handleUpdateFish}
            onDeleteFish={handleDeleteFish}
            onLogActivity={handleLogActivity}
            curatorProfile={curatorProfile}
            onUpdateCuratorProfile={setCuratorProfile}
          />
        )}
      </div>

      {/* Footer Block */}
      <Footer />
    </div>
  );
}
