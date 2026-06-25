/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum FishType {
  Halfmoon = "Halfmoon",
  Plakat = "Plakat",
  Crowntail = "Crowntail",
  DumboEar = "Dumbo Ear",
  Alien = "Alien",
  KoiGalaxy = "Koi Galaxy"
}

export enum FishStatus {
  Available = "AVAILABLE",
  Sold = "SOLD",
  Archived = "ARCHIVED"
}

export interface FishSpecimen {
  id: string; // e.g. "BT-0492", "BA-089"
  slug: string; // e.g. "crimson-nebula"
  name: string;
  type: FishType;
  color: string; // e.g. "Red / Blue"
  gender: "Male" | "Female";
  age: string; // e.g. "4 Months"
  status: FishStatus;
  price: number;
  description: string;
  temperamentAndHealth: string;
  imageCover: string;
  galleryImages: string[];
  featured: boolean;
  createdAt: string; // ISO string
}

export interface ActivityLog {
  id: string;
  title: string;
  description: string;
  time: string; // e.g. "10:42 AM Today", "Yesterday, 4:15 PM"
  icon: "add_circle" | "shopping_bag" | "edit" | "delete";
}

export function formatRupiah(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value);
}
