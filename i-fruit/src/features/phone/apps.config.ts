import type { AppId } from "@/types";

export interface AppMeta {
  id: AppId;
  name: string;
  icon: string;
  gradient: string;
}

export const APPS: AppMeta[] = [
  { id: "snapmatic", name: "Snapmatic", icon: "📸", gradient: "from-pink-500 to-purple-600" },
  { id: "whatup", name: "WhatUp", icon: "💬", gradient: "from-green-400 to-emerald-600" },
  { id: "rydeme", name: "RydeMe", icon: "🚗", gradient: "from-yellow-400 to-amber-600" },
  { id: "waink", name: "Waink", icon: "🎬", gradient: "from-red-500 to-rose-600" },
  { id: "contacts", name: "Contacts", icon: "👤", gradient: "from-blue-400 to-indigo-600" },
  { id: "news", name: "News", icon: "📰", gradient: "from-gray-400 to-gray-600" },
];

export const DOCK_IDS: AppId[] = ["snapmatic", "whatup", "rydeme", "contacts"];