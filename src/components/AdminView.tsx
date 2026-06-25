/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { FishSpecimen, FishType, FishStatus, ActivityLog, formatRupiah } from "../types";

interface CuratorProfile {
  name: string;
  email: string;
  avatar: string;
}

interface AdminViewProps {
  specimens: FishSpecimen[];
  activityLogs: ActivityLog[];
  onAddFish: (newFish: FishSpecimen) => void;
  onUpdateFish: (updatedFish: FishSpecimen) => void;
  onDeleteFish: (id: string) => void;
  onLogActivity: (title: string, description: string, icon: "add_circle" | "shopping_bag" | "edit" | "delete") => void;
  curatorProfile: CuratorProfile;
  onUpdateCuratorProfile: (profile: CuratorProfile) => void;
}

export default function AdminView({
  specimens,
  activityLogs,
  onAddFish,
  onUpdateFish,
  onDeleteFish,
  onLogActivity,
  curatorProfile,
  onUpdateCuratorProfile
}: AdminViewProps) {
  // Sidebar tab state
  const [activeSidebarTab, setActiveSidebarTab] = useState<"dashboard" | "inventory" | "sales" | "analytics" | "settings">("dashboard");

  // Filter/search states in inventory manifest
  const [adminSearch, setAdminSearch] = useState("");
  const [adminTypeFilter, setAdminTypeFilter] = useState("all");
  const [adminStatusFilter, setAdminStatusFilter] = useState("all");

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingFish, setEditingFish] = useState<FishSpecimen | null>(null);

  // Form states for Add / Edit
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    type: FishType.Halfmoon,
    color: "",
    gender: "Male" as "Male" | "Female",
    age: "",
    status: FishStatus.Available,
    price: 1500000,
    description: "",
    temperamentAndHealth: "",
    imageCover: ""
  });

  // Reset form helper
  const resetForm = () => {
    setFormData({
      id: `BA-${Math.floor(100 + Math.random() * 900)}`,
      name: "",
      type: FishType.Halfmoon,
      color: "",
      gender: "Male",
      age: "4 Months",
      status: FishStatus.Available,
      price: 1500000,
      description: "",
      temperamentAndHealth: "Highly active and exhibits pristine swimming stamina. Acclimated to standard acidic aquatic parameters: pH 6.8, Temp 78°F.",
      imageCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuAf35tWzttCvtN-rWDHxH1JiSFrppNodZXD3ccV1rJo1PXgFzUZ2CHVfigjo2F4pWWuxV09miRHwYoqTrm_9kjuqIkrzoApe4GdUDt3-qwidTBjLiGookNAtwAYZHsBsmKhq6q0nwxZPD8o1azzgyeSnOm5Frk0VbHYO-eDXOi-_qC7irfmyooO2p5p9tteEgkorDHmqGUx2DZUFV14Z7kpqx1YHcA5DsvqMc6qJR57S-zr_2Cr7jAfLku93jItqW9bRCeeC3iHO5BV"
    });
  };

  const handleOpenAddModal = () => {
    resetForm();
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (fish: FishSpecimen) => {
    setEditingFish(fish);
    setFormData({
      id: fish.id,
      name: fish.name,
      type: fish.type,
      color: fish.color,
      gender: fish.gender,
      age: fish.age,
      status: fish.status,
      price: fish.price,
      description: fish.description,
      temperamentAndHealth: fish.temperamentAndHealth,
      imageCover: fish.imageCover
    });
  };

  // Submit Handler (Covers both ADD and EDIT)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.color || !formData.imageCover) return;

    if (editingFish) {
      // Edit mode
      const updated: FishSpecimen = {
        ...editingFish,
        name: formData.name,
        type: formData.type,
        color: formData.color,
        gender: formData.gender,
        age: formData.age,
        status: formData.status,
        price: Number(formData.price),
        description: formData.description,
        temperamentAndHealth: formData.temperamentAndHealth,
        imageCover: formData.imageCover,
        galleryImages: [formData.imageCover] // fallback gallery list
      };
      onUpdateFish(updated);
      onLogActivity(
        "Metadata Updated",
        `Revised records for ${formData.name} (#${formData.id}) matching updated traits.`,
        "edit"
      );
      setEditingFish(null);
    } else {
      // Add mode
      const slug = formData.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      const newFish: FishSpecimen = {
        id: formData.id || `BA-${Math.floor(100 + Math.random() * 900)}`,
        slug: slug,
        name: formData.name,
        type: formData.type,
        color: formData.color,
        gender: formData.gender,
        age: formData.age,
        status: formData.status,
        price: Number(formData.price),
        description: formData.description,
        temperamentAndHealth: formData.temperamentAndHealth,
        imageCover: formData.imageCover,
        galleryImages: [formData.imageCover],
        featured: false,
        createdAt: new Date().toISOString()
      };
      onAddFish(newFish);
      onLogActivity(
        "New Subject Added",
        `${newFish.name} (#${newFish.id}) registered into gallery manifest.`,
        "add_circle"
      );
      setIsAddModalOpen(false);
    }
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to permanently delete ${name} (#${id})?`)) {
      onDeleteFish(id);
      onLogActivity(
        "Subject Removed",
        `${name} (#${id}) records purged from active databases.`,
        "delete"
      );
    }
  };

  // Filtered specimens for the admin grid/table
  const filteredSpecimens = useMemo(() => {
    return specimens.filter((fish) => {
      const matchesSearch =
        fish.name.toLowerCase().includes(adminSearch.toLowerCase()) ||
        fish.id.toLowerCase().includes(adminSearch.toLowerCase()) ||
        fish.color.toLowerCase().includes(adminSearch.toLowerCase());

      const matchesType =
        adminTypeFilter === "all" || fish.type.toLowerCase() === adminTypeFilter.toLowerCase();

      const matchesStatus =
        adminStatusFilter === "all" || fish.status.toLowerCase() === adminStatusFilter.toLowerCase();

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [specimens, adminSearch, adminTypeFilter, adminStatusFilter]);

  // Compute stats counters
  const totalCount = specimens.length;
  const availableCount = specimens.filter((s) => s.status === FishStatus.Available).length;
  const soldAndArchivedCount = specimens.filter((s) => s.status === FishStatus.Sold || s.status === FishStatus.Archived).length;

  return (
    <div className="w-full max-w-container-max mx-auto px-6 md:px-12 py-12 relative z-10 flex flex-col lg:flex-row gap-8 mt-6">
      {/* Sidebar (Navigation Rail) */}
      <aside className="w-full lg:w-64 bg-surface-slate/30 border border-surface-container-highest/60 rounded-xl p-4 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible">
        <button
          onClick={() => setActiveSidebarTab("dashboard")}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-label-caps tracking-wider uppercase w-full text-left transition-colors whitespace-nowrap focus:outline-none cursor-pointer ${
            activeSidebarTab === "dashboard"
              ? "bg-electric-blue text-ivory-white"
              : "text-on-surface-variant hover:bg-surface-container-highest/40 hover:text-on-surface"
          }`}
        >
          <span className="material-symbols-outlined text-lg">dashboard</span>
          <span>Dashboard</span>
        </button>
        <button
          onClick={() => setActiveSidebarTab("inventory")}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-label-caps tracking-wider uppercase w-full text-left transition-colors whitespace-nowrap focus:outline-none cursor-pointer ${
            activeSidebarTab === "inventory"
              ? "bg-electric-blue text-ivory-white"
              : "text-on-surface-variant hover:bg-surface-container-highest/40 hover:text-on-surface"
          }`}
        >
          <span className="material-symbols-outlined text-lg">inventory</span>
          <span>Inventory</span>
        </button>
        <button
          onClick={() => setActiveSidebarTab("sales")}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-label-caps tracking-wider uppercase w-full text-left transition-colors whitespace-nowrap focus:outline-none cursor-pointer ${
            activeSidebarTab === "sales"
              ? "bg-electric-blue text-ivory-white"
              : "text-on-surface-variant hover:bg-surface-container-highest/40 hover:text-on-surface"
          }`}
        >
          <span className="material-symbols-outlined text-lg">payments</span>
          <span>Sales & Inquiries</span>
        </button>
        <button
          onClick={() => setActiveSidebarTab("analytics")}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-label-caps tracking-wider uppercase w-full text-left transition-colors whitespace-nowrap focus:outline-none cursor-pointer ${
            activeSidebarTab === "analytics"
              ? "bg-electric-blue text-ivory-white"
              : "text-on-surface-variant hover:bg-surface-container-highest/40 hover:text-on-surface"
          }`}
        >
          <span className="material-symbols-outlined text-lg">trending_up</span>
          <span>Analytics</span>
        </button>
        <button
          onClick={() => setActiveSidebarTab("settings")}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-label-caps tracking-wider uppercase w-full text-left transition-colors whitespace-nowrap focus:outline-none cursor-pointer ${
            activeSidebarTab === "settings"
              ? "bg-electric-blue text-ivory-white"
              : "text-on-surface-variant hover:bg-surface-container-highest/40 hover:text-on-surface"
          }`}
        >
          <span className="material-symbols-outlined text-lg">settings</span>
          <span>Settings</span>
        </button>
      </aside>

      {/* Main Panel */}
      <main className="flex-1 space-y-12">
        {/* Header Block */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-surface-container-highest/40 pb-4">
          <div>
            <h1 className="font-headline-lg text-3xl md:text-4xl text-ivory-white capitalize">
              {activeSidebarTab === "dashboard" ? "Curation Overview" : `${activeSidebarTab} Manifest`}
            </h1>
            <p className="font-body-md text-sm text-on-surface-variant mt-1">
              Active ledger for biological specimens, transactions, and logs.
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-4">
            {/* Active Curator Badge */}
            <div className="flex items-center gap-3 bg-surface-slate/20 border border-surface-container-highest/60 rounded-xl px-4 py-2">
              <img
                src={curatorProfile.avatar}
                alt={curatorProfile.name}
                className="w-8 h-8 rounded-full object-cover border border-electric-blue/40"
                referrerPolicy="no-referrer"
              />
              <div className="text-left">
                <div className="font-label-caps text-[8px] text-on-surface-variant uppercase tracking-widest leading-none">Curator</div>
                <div className="font-headline-md text-xs text-ivory-white font-medium mt-0.5 leading-none">{curatorProfile.name}</div>
              </div>
            </div>

            <button
              onClick={handleOpenAddModal}
              className="bg-ivory-white hover:bg-electric-blue hover:text-ivory-white text-deep-void font-label-caps text-xs tracking-widest uppercase px-5 py-3 rounded-lg transition-all duration-300 flex items-center gap-2 cursor-pointer active:scale-95 shadow-md h-12"
            >
              <span className="material-symbols-outlined text-base">add_circle</span>
              Add New Fish
            </button>
          </div>
        </div>

        {/* --- TAB CONTENT: DASHBOARD (Active tab by default) --- */}
        {activeSidebarTab === "dashboard" && (
          <div className="space-y-12">
            {/* Stats Row */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-surface-slate/40 border border-surface-container-highest/60 p-6 rounded-xl relative overflow-hidden flex flex-col justify-between h-36">
                <div>
                  <span className="font-label-caps text-[10px] text-on-surface-variant tracking-wider uppercase">
                    Total Collection
                  </span>
                  <p className="font-display-lg text-4xl text-ivory-white font-medium mt-1">
                    {totalCount}
                  </p>
                </div>
                <div className="absolute right-4 bottom-4 text-on-surface-variant/20">
                  <span className="material-symbols-outlined text-5xl">database</span>
                </div>
                <p className="text-xs text-on-surface-variant">Archived catalog items included</p>
              </div>

              <div className="bg-surface-slate/40 border border-surface-container-highest/60 p-6 rounded-xl relative overflow-hidden flex flex-col justify-between h-36">
                <div>
                  <span className="font-label-caps text-[10px] text-on-surface-variant tracking-wider uppercase">
                    Available for Acquisition
                  </span>
                  <p className="font-display-lg text-4xl text-electric-blue font-medium mt-1">
                    {availableCount}
                  </p>
                </div>
                <div className="absolute right-4 bottom-4 text-electric-blue/20">
                  <span className="material-symbols-outlined text-5xl">shopping_cart</span>
                </div>
                <p className="text-xs text-on-surface-variant">Active stock currently displayed</p>
              </div>

              <div className="bg-surface-slate/40 border border-surface-container-highest/60 p-6 rounded-xl relative overflow-hidden flex flex-col justify-between h-36">
                <div>
                  <span className="font-label-caps text-[10px] text-on-surface-variant tracking-wider uppercase">
                    Archived & Sold
                  </span>
                  <p className="font-display-lg text-4xl text-vibrant-magenta font-medium mt-1">
                    {soldAndArchivedCount}
                  </p>
                </div>
                <div className="absolute right-4 bottom-4 text-vibrant-magenta/20">
                  <span className="material-symbols-outlined text-5xl">archive</span>
                </div>
                <p className="text-xs text-on-surface-variant">Locked inside private collections</p>
              </div>
            </section>

            {/* Main Content Layout: Manifest Table Left, Logs Panel Right */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
              {/* Manifest Inventory Table (8 columns) */}
              <div className="xl:col-span-8 bg-surface-slate/20 rounded-xl border border-surface-container-highest p-6 space-y-6">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                  <h2 className="font-headline-md text-xl text-ivory-white">Subject Ledger</h2>

                  {/* Inline filter inputs */}
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={adminSearch}
                      onChange={(e) => setAdminSearch(e.target.value)}
                      placeholder="Search code/name..."
                      className="bg-deep-void border border-surface-container-highest rounded-lg px-3 py-1.5 text-xs text-on-surface placeholder-on-surface-variant/40 outline-none w-44 focus:border-electric-blue"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-surface-container-highest text-[10px] font-label-caps text-on-surface-variant tracking-wider uppercase">
                        <th className="py-3 px-2">Subject</th>
                        <th className="py-3 px-2">Strain / Class</th>
                        <th className="py-3 px-2">Status</th>
                        <th className="py-3 px-2">Value</th>
                        <th className="py-3 px-2 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-container-highest/40">
                      {filteredSpecimens.slice(0, 5).map((fish) => (
                        <tr key={fish.id} className="hover:bg-surface-slate/20 transition-colors">
                          <td className="py-3 px-2 flex items-center gap-3">
                            <img
                              src={fish.imageCover}
                              alt={fish.name}
                              className="w-10 h-10 rounded object-cover bg-black"
                              referrerPolicy="no-referrer"
                            />
                            <div>
                              <div className="font-body-md text-sm text-ivory-white font-medium">{fish.name}</div>
                              <span className="font-mono text-[10px] text-on-surface-variant uppercase">{fish.id}</span>
                            </div>
                          </td>
                          <td className="py-3 px-2 font-body-md text-xs text-on-surface">
                            {fish.type}
                          </td>
                          <td className="py-3 px-2">
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded text-[9px] font-label-caps tracking-widest uppercase ${
                                fish.status === FishStatus.Available
                                  ? "bg-electric-blue/10 border border-electric-blue/20 text-electric-blue"
                                  : fish.status === FishStatus.Sold
                                  ? "bg-on-surface-variant/10 border border-surface-container-highest text-on-surface-variant"
                                  : "bg-vibrant-magenta/10 border border-vibrant-magenta/20 text-vibrant-magenta"
                              }`}
                            >
                              {fish.status}
                            </span>
                          </td>
                          <td className="py-3 px-2 font-mono text-xs text-on-surface-variant">
                            {formatRupiah(fish.price)}
                          </td>
                          <td className="py-3 px-2 text-right space-x-1">
                            <button
                              onClick={() => handleOpenEditModal(fish)}
                              className="p-1 text-on-surface-variant hover:text-electric-blue hover:bg-surface-container rounded transition-all cursor-pointer focus:outline-none"
                              title="Edit metadata"
                            >
                              <span className="material-symbols-outlined text-sm">edit</span>
                            </button>
                            <button
                              onClick={() => handleDelete(fish.id, fish.name)}
                              className="p-1 text-on-surface-variant hover:text-rose-500 hover:bg-surface-container rounded transition-all cursor-pointer focus:outline-none"
                              title="Purge record"
                            >
                              <span className="material-symbols-outlined text-sm">delete</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {filteredSpecimens.length > 5 && (
                  <div className="text-center">
                    <button
                      onClick={() => setActiveSidebarTab("inventory")}
                      className="font-label-caps text-xs text-electric-blue hover:text-ivory-white transition-colors uppercase focus:outline-none cursor-pointer"
                    >
                      View All {filteredSpecimens.length} Records
                    </button>
                  </div>
                )}
              </div>

              {/* Recent Activity Panel Timeline (4 columns) */}
              <div className="xl:col-span-4 bg-surface-slate/20 rounded-xl border border-surface-container-highest p-6 space-y-6">
                <h2 className="font-headline-md text-xl text-ivory-white pb-2 border-b border-surface-container-highest/60">
                  System Logs
                </h2>

                {/* Vertical connected timeline */}
                <div className="relative pl-6 space-y-8">
                  {/* Vertical Line */}
                  <div className="absolute top-2 bottom-2 left-3 w-0.5 bg-surface-container-highest"></div>

                  {activityLogs.map((log) => (
                    <div key={log.id} className="relative flex gap-4">
                      {/* Node Icon Indicator */}
                      <div className="absolute -left-6 transform -translate-x-1/2 w-6 h-6 rounded-full bg-deep-void border border-surface-container-highest flex items-center justify-center z-10">
                        <span className="material-symbols-outlined text-xs text-electric-blue select-none">
                          {log.icon || "info"}
                        </span>
                      </div>

                      <div>
                        <h4 className="font-body-md text-sm text-ivory-white font-medium">
                          {log.title}
                        </h4>
                        <p className="font-body-md text-xs text-on-surface-variant mt-0.5 leading-relaxed">
                          {log.description}
                        </p>
                        <span className="block font-mono text-[9px] text-on-surface-variant/60 mt-1 uppercase">
                          {log.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- TAB CONTENT: INVENTORY --- */}
        {activeSidebarTab === "inventory" && (
          <div className="bg-surface-slate/20 rounded-xl border border-surface-container-highest p-6 space-y-6">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 pb-4 border-b border-surface-container-highest/40">
              <h2 className="font-headline-md text-xl text-ivory-white">All Collection Inventory</h2>

              {/* Multi search and filtering panel */}
              <div className="flex flex-wrap items-center gap-4">
                <input
                  type="text"
                  value={adminSearch}
                  onChange={(e) => setAdminSearch(e.target.value)}
                  placeholder="Search name, code, color..."
                  className="bg-deep-void border border-surface-container-highest rounded-lg px-3 py-2 text-sm text-on-surface placeholder-on-surface-variant/40 outline-none w-56 focus:border-electric-blue"
                />

                <select
                  value={adminTypeFilter}
                  onChange={(e) => setAdminTypeFilter(e.target.value)}
                  className="bg-deep-void border border-surface-container-highest rounded-lg px-3 py-2 text-sm text-on-surface focus:border-electric-blue outline-none cursor-pointer"
                >
                  <option value="all">All Classes</option>
                  {Object.values(FishType).map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>

                <select
                  value={adminStatusFilter}
                  onChange={(e) => setAdminStatusFilter(e.target.value)}
                  className="bg-deep-void border border-surface-container-highest rounded-lg px-3 py-2 text-sm text-on-surface focus:border-electric-blue outline-none cursor-pointer"
                >
                  <option value="all">All Statuses</option>
                  {Object.values(FishStatus).map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-surface-container-highest text-[10px] font-label-caps text-on-surface-variant tracking-wider uppercase">
                    <th className="py-3 px-3">Subject Image & Code</th>
                    <th className="py-3 px-3">Strain / Class</th>
                    <th className="py-3 px-3">Color Matrix</th>
                    <th className="py-3 px-3">Gender / Age</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3">Value</th>
                    <th className="py-3 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-highest/40">
                  {filteredSpecimens.map((fish) => (
                    <tr key={fish.id} className="hover:bg-surface-slate/20 transition-colors">
                      <td className="py-4 px-3 flex items-center gap-4">
                        <img
                          src={fish.imageCover}
                          alt={fish.name}
                          className="w-12 h-12 rounded object-cover bg-black"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <div className="font-body-md text-sm text-ivory-white font-semibold">{fish.name}</div>
                          <span className="font-mono text-xs text-on-surface-variant uppercase">{fish.id}</span>
                        </div>
                      </td>
                      <td className="py-4 px-3 font-body-md text-sm text-on-surface">
                        {fish.type}
                      </td>
                      <td className="py-4 px-3 font-body-md text-xs text-on-surface-variant max-w-xs truncate">
                        {fish.color}
                      </td>
                      <td className="py-4 px-3 font-body-md text-xs text-on-surface-variant">
                        {fish.gender} • {fish.age}
                      </td>
                      <td className="py-4 px-3">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded text-[10px] font-label-caps tracking-widest uppercase ${
                            fish.status === FishStatus.Available
                              ? "bg-electric-blue/10 border border-electric-blue/20 text-electric-blue"
                              : fish.status === FishStatus.Sold
                              ? "bg-on-surface-variant/10 border border-surface-container-highest text-on-surface-variant"
                              : "bg-vibrant-magenta/10 border border-vibrant-magenta/20 text-vibrant-magenta"
                          }`}
                        >
                          {fish.status}
                        </span>
                      </td>
                      <td className="py-4 px-3 font-mono text-sm text-on-surface font-semibold">
                        {formatRupiah(fish.price)}
                      </td>
                      <td className="py-4 px-3 text-right space-x-2">
                        <button
                          onClick={() => handleOpenEditModal(fish)}
                          className="p-1.5 text-on-surface-variant hover:text-electric-blue hover:bg-surface-container rounded transition-all cursor-pointer focus:outline-none"
                          title="Edit metadata"
                        >
                          <span className="material-symbols-outlined text-base">edit</span>
                        </button>
                        <button
                          onClick={() => handleDelete(fish.id, fish.name)}
                          className="p-1.5 text-on-surface-variant hover:text-rose-500 hover:bg-surface-container rounded transition-all cursor-pointer focus:outline-none"
                          title="Purge record"
                        >
                          <span className="material-symbols-outlined text-base">delete</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* --- TAB CONTENT: SALES & INQUIRIES --- */}
        {activeSidebarTab === "sales" && (
          <div className="bg-surface-slate/20 rounded-xl border border-surface-container-highest p-6 space-y-6">
            <h2 className="font-headline-md text-xl text-ivory-white pb-2 border-b border-surface-container-highest/60">
              Acquisition Logs & Sales History
            </h2>
            <p className="font-body-md text-sm text-on-surface-variant">
              Transactions, transfer locks, and buyer inquiries are logged in real-time.
            </p>

            <div className="bg-deep-void border border-surface-container-highest rounded-xl p-8 text-center space-y-4">
              <span className="material-symbols-outlined text-5xl text-on-surface-variant/40 animate-pulse">
                receipt_long
              </span>
              <h3 className="font-headline-md text-lg text-ivory-white">Inquiry Ledger Active</h3>
              <p className="font-body-md text-xs text-on-surface-variant max-w-sm mx-auto">
                Acquisitions requested on specimen detail pages append logs automatically and change specimen status to SOLD.
              </p>
            </div>
          </div>
        )}

        {/* --- TAB CONTENT: ANALYTICS --- */}
        {activeSidebarTab === "analytics" && (
          <div className="bg-surface-slate/20 rounded-xl border border-surface-container-highest p-6 space-y-6">
            <h2 className="font-headline-md text-xl text-ivory-white pb-2 border-b border-surface-container-highest/60">
              Curation Analytics & Growth
            </h2>
            <p className="font-body-md text-sm text-on-surface-variant">
              Demographics of collection types and pricing ranges inside active catalogs.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div className="bg-deep-void p-6 rounded-xl border border-surface-container-highest space-y-4">
                <h4 className="font-label-caps text-xs text-on-surface-variant uppercase tracking-wider">Strain Layout Count</h4>
                <div className="space-y-2">
                  {Object.values(FishType).map((t) => {
                    const count = specimens.filter((s) => s.type === t).length;
                    const percent = specimens.length ? Math.round((count / specimens.length) * 100) : 0;
                    return (
                      <div key={t} className="space-y-1">
                        <div className="flex justify-between text-xs font-body-md">
                          <span className="text-ivory-white">{t}</span>
                          <span className="text-on-surface-variant">{count} specimens ({percent}%)</span>
                        </div>
                        <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
                          <div className="h-full bg-electric-blue rounded-full" style={{ width: `${percent}%` }}></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-deep-void p-6 rounded-xl border border-surface-container-highest space-y-4">
                <h4 className="font-label-caps text-xs text-on-surface-variant uppercase tracking-wider">Acquisition Pricing Index</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-body-md py-1 border-b border-surface-container-highest/40">
                    <span className="text-on-surface-variant">Avg Specimen Price</span>
                    <span className="text-ivory-white font-semibold">
                      {specimens.length ? formatRupiah(Math.round(specimens.reduce((acc, curr) => acc + curr.price, 0) / specimens.length)) : "Rp 0"}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs font-body-md py-1 border-b border-surface-container-highest/40">
                    <span className="text-on-surface-variant">Max Single Value</span>
                    <span className="text-electric-blue font-semibold">
                      {specimens.length ? formatRupiah(Math.max(...specimens.map((s) => s.price))) : "Rp 0"}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs font-body-md py-1">
                    <span className="text-on-surface-variant">Min Single Value</span>
                    <span className="text-vibrant-magenta font-semibold">
                      {specimens.length ? formatRupiah(Math.min(...specimens.map((s) => s.price))) : "Rp 0"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- TAB CONTENT: SETTINGS --- */}
        {activeSidebarTab === "settings" && (
          <div className="bg-surface-slate/20 rounded-xl border border-surface-container-highest p-6 space-y-6">
            <h2 className="font-headline-md text-xl text-ivory-white pb-2 border-b border-surface-container-highest/60">
              Curation Portal Settings
            </h2>
            <p className="font-body-md text-sm text-on-surface-variant">
              Manage local server mocks, curator credentials, and database catalogs.
            </p>

            {/* Curator Profile Customizer */}
            <div className="bg-deep-void p-6 rounded-xl border border-surface-container-highest space-y-6">
              <div>
                <h4 className="font-label-caps text-xs text-on-surface-variant uppercase tracking-wider mb-1">Curator Profile Details</h4>
                <p className="font-body-md text-xs text-on-surface-variant leading-relaxed">
                  Personalize your credentials displayed in the BettaArt curation portal header and system log ledger.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-wider mb-1.5 font-bold">
                    Curator Name
                  </label>
                  <input
                    type="text"
                    value={curatorProfile.name}
                    onChange={(e) => onUpdateCuratorProfile({ ...curatorProfile, name: e.target.value })}
                    className="w-full bg-surface-slate border border-surface-container-highest rounded-lg px-4 py-2.5 text-sm text-on-surface focus:border-electric-blue outline-none"
                    placeholder="e.g. Ruslan Nanding"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-wider mb-1.5 font-bold">
                    Curator Email
                  </label>
                  <input
                    type="email"
                    value={curatorProfile.email}
                    onChange={(e) => onUpdateCuratorProfile({ ...curatorProfile, email: e.target.value })}
                    className="w-full bg-surface-slate border border-surface-container-highest rounded-lg px-4 py-2.5 text-sm text-on-surface focus:border-electric-blue outline-none"
                    placeholder="e.g. ruslannanding@gmail.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-wider mb-2 font-bold">
                  Curator Avatar Image
                </label>
                
                {/* Visual Avatar Presets selector */}
                <div className="flex flex-wrap gap-4 mb-4">
                  {[
                    {
                      name: "Classic Curator",
                      url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
                    },
                    {
                      name: "Cyber Aesthetic",
                      url: "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&w=150&h=150&q=80"
                    },
                    {
                      name: "Creative Modern",
                      url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
                    }
                  ].map((preset) => (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() => onUpdateCuratorProfile({ ...curatorProfile, avatar: preset.url })}
                      className={`flex items-center gap-2 p-1.5 rounded-lg border transition-all cursor-pointer focus:outline-none ${
                        curatorProfile.avatar === preset.url
                          ? "border-electric-blue bg-surface-slate/50"
                          : "border-surface-container-highest hover:border-outline bg-transparent"
                      }`}
                    >
                      <img src={preset.url} alt={preset.name} className="w-8 h-8 rounded-full object-cover" />
                      <span className="text-xs text-on-surface-variant px-1">{preset.name}</span>
                    </button>
                  ))}
                </div>

                {/* Custom Avatar URL Field */}
                <div>
                  <span className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-wider mb-1.5 font-semibold">Or Custom Avatar Image URL</span>
                  <input
                    type="url"
                    value={curatorProfile.avatar}
                    onChange={(e) => onUpdateCuratorProfile({ ...curatorProfile, avatar: e.target.value })}
                    className="w-full bg-surface-slate border border-surface-container-highest rounded-lg px-4 py-2.5 text-sm text-on-surface focus:border-electric-blue outline-none"
                    placeholder="Paste direct .png/.jpg avatar address..."
                  />
                </div>
              </div>
            </div>

            <div className="bg-deep-void p-6 rounded-xl border border-surface-container-highest space-y-4">
              <h4 className="font-label-caps text-xs text-on-surface-variant uppercase tracking-wider">Ledger Reset Option</h4>
              <p className="font-body-md text-xs text-on-surface-variant leading-relaxed">
                Reset your collection database to original high-end parameters. This will remove all added specimens and restore the initial mock profiles.
              </p>
              <button
                onClick={() => {
                  if (window.confirm("Restore entire catalog to original defaults? All local revisions will be overwritten.")) {
                    localStorage.removeItem("betta_specimens");
                    localStorage.removeItem("betta_activity_logs");
                    localStorage.removeItem("betta_curator_profile");
                    window.location.reload();
                  }
                }}
                className="bg-rose-600/10 hover:bg-rose-600/25 border border-rose-600/40 text-rose-400 font-label-caps text-xs uppercase tracking-widest px-4 py-2 rounded-lg transition-colors cursor-pointer"
              >
                Reset Database
              </button>
            </div>
          </div>
        )}
      </main>

      {/* --- MODAL: ADD / EDIT FISH FORM --- */}
      {(isAddModalOpen || editingFish) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => {
              setIsAddModalOpen(false);
              setEditingFish(null);
            }}
            className="absolute inset-0 bg-deep-void/90 backdrop-blur-sm cursor-pointer"
          ></div>

          {/* Form container */}
          <div className="relative w-full max-w-2xl bg-surface-slate border border-surface-container-highest rounded-2xl p-6 md:p-8 shadow-2xl z-10 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="flex justify-between items-center border-b border-surface-container-highest pb-4 mb-6">
              <div>
                <h3 className="font-headline-md text-2xl text-ivory-white">
                  {editingFish ? `Edit ${formData.name}` : "Add New Live Specimen"}
                </h3>
                <p className="font-body-md text-xs text-on-surface-variant mt-1">
                  Ensure metadata parameters are highly accurate to match premium collector expectations.
                </p>
              </div>
              <button
                onClick={() => {
                  setIsAddModalOpen(false);
                  setEditingFish(null);
                }}
                className="text-on-surface-variant hover:text-ivory-white cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Scrollable Form Body */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto pr-2 space-y-6 custom-scroll">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* ID Input */}
                <div>
                  <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-wider mb-1.5 font-bold">
                    Specimen Code ID *
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.id}
                    onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                    placeholder="e.g. BA-102"
                    className="w-full bg-deep-void border border-surface-container-highest rounded-lg px-4 py-3 text-sm text-on-surface focus:border-electric-blue outline-none"
                  />
                </div>

                {/* Name Input */}
                <div>
                  <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-wider mb-1.5 font-bold">
                    Specimen Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Cerulean Ghost"
                    className="w-full bg-deep-void border border-surface-container-highest rounded-lg px-4 py-3 text-sm text-on-surface focus:border-electric-blue outline-none"
                  />
                </div>

                {/* Strain Class */}
                <div>
                  <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-wider mb-1.5 font-bold">
                    Strain Class Type *
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as FishType })}
                    className="w-full bg-deep-void border border-surface-container-highest rounded-lg px-4 py-3 text-sm text-on-surface focus:border-electric-blue outline-none cursor-pointer"
                  >
                    {Object.values(FishType).map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                {/* Color Matrix */}
                <div>
                  <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-wider mb-1.5 font-bold">
                    Color Matrix *
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.color}
                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                    placeholder="e.g. Marbled Orange / White"
                    className="w-full bg-deep-void border border-surface-container-highest rounded-lg px-4 py-3 text-sm text-on-surface focus:border-electric-blue outline-none"
                  />
                </div>

                {/* Gender */}
                <div>
                  <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-wider mb-1.5 font-bold">
                    Gender *
                  </label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value as "Male" | "Female" })}
                    className="w-full bg-deep-void border border-surface-container-highest rounded-lg px-4 py-3 text-sm text-on-surface focus:border-electric-blue outline-none cursor-pointer"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                {/* Age */}
                <div>
                  <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-wider mb-1.5 font-bold">
                    Age Cycle *
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    placeholder="e.g. 4 Months"
                    className="w-full bg-deep-void border border-surface-container-highest rounded-lg px-4 py-3 text-sm text-on-surface focus:border-electric-blue outline-none"
                  />
                </div>

                {/* Status */}
                <div>
                  <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-wider mb-1.5 font-bold">
                    Stock Status *
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as FishStatus })}
                    className="w-full bg-deep-void border border-surface-container-highest rounded-lg px-4 py-3 text-sm text-on-surface focus:border-electric-blue outline-none cursor-pointer"
                  >
                    {Object.values(FishStatus).map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Price */}
                <div>
                  <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-wider mb-1.5 font-bold">
                    Acquisition Price (Rupiah) *
                  </label>
                  <input
                    required
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    placeholder="e.g. 1500000"
                    className="w-full bg-deep-void border border-surface-container-highest rounded-lg px-4 py-3 text-sm text-on-surface focus:border-electric-blue outline-none"
                  />
                </div>
              </div>

              {/* Cover Image Hotlink URL */}
              <div>
                <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-wider mb-1.5 font-bold">
                  Image Cover URL Hotlink *
                </label>
                <input
                  required
                  type="url"
                  value={formData.imageCover}
                  onChange={(e) => setFormData({ ...formData, imageCover: e.target.value })}
                  placeholder="Paste direct .png/.jpg hotlink address..."
                  className="w-full bg-deep-void border border-surface-container-highest rounded-lg px-4 py-3 text-sm text-on-surface focus:border-electric-blue outline-none"
                />
                <span className="block text-[10px] text-on-surface-variant/70 italic mt-1">
                  You can use one of our beautiful hotlinks or any external static image address.
                </span>
              </div>

              {/* Description */}
              <div>
                <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-wider mb-1.5 font-bold">
                  Specimen Catalog Description *
                </label>
                <textarea
                  required
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Provide brief high-end visual features of this specimen..."
                  className="w-full bg-deep-void border border-surface-container-highest rounded-lg px-4 py-3 text-sm text-on-surface focus:border-electric-blue outline-none resize-none"
                />
              </div>

              {/* Temperament & Health */}
              <div>
                <label className="block text-[10px] font-label-caps text-on-surface-variant uppercase tracking-wider mb-1.5 font-bold">
                  Temperament & Health Profile
                </label>
                <textarea
                  rows={2}
                  value={formData.temperamentAndHealth}
                  onChange={(e) => setFormData({ ...formData, temperamentAndHealth: e.target.value })}
                  placeholder="Details regarding water pH, temp acclimation, flaring stamina, and feeding schedule..."
                  className="w-full bg-deep-void border border-surface-container-highest rounded-lg px-4 py-3 text-sm text-on-surface focus:border-electric-blue outline-none resize-none"
                />
              </div>

              {/* Footer Actions */}
              <div className="flex gap-4 pt-4 border-t border-surface-container-highest">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddModalOpen(false);
                    setEditingFish(null);
                  }}
                  className="w-1/2 border border-surface-container-highest text-on-surface font-label-caps text-xs py-3 rounded-lg hover:bg-surface-container cursor-pointer transition-colors"
                >
                  CANCEL
                  </button>
                <button
                  type="submit"
                  className="w-1/2 bg-ivory-white text-deep-void font-label-caps text-xs py-3 rounded-lg hover:bg-electric-blue hover:text-ivory-white cursor-pointer transition-colors font-bold"
                >
                  {editingFish ? "SAVE CHANGES" : "ADD TO LEDGER"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
