"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const apps = [
  { id: "snapmatic", name: "Snapmatic", icon: "📸", color: "from-pink-500 to-purple-600" },
  { id: "whatup", name: "WhatUp", icon: "💬", color: "from-green-400 to-emerald-600" },
  { id: "rydeme", name: "RydeMe", icon: "🚗", color: "from-yellow-400 to-amber-600" },
  { id: "waink", name: "Waink", icon: "🎬", color: "from-red-500 to-rose-600" },
  { id: "contacts", name: "Contacts", icon: "👤", color: "from-blue-400 to-indigo-600" },
  { id: "news", name: "News", icon: "📰", color: "from-gray-400 to-gray-600" },
];

const dock = apps.slice(0, 4); // 4 apps dans le dock

export function HomeScreen({ onOpenApp }: { onOpenApp: (id: string) => void }) {
  const [pressed, setPressed] = useState<string | null>(null);

  return (
    <div className="h-full flex flex-col p-4 pt-12">
      {/* Grille d'apps */}
      <div className="grid grid-cols-4 gap-4 flex-1">
        {apps.map((app) => (
          <motion.button
            key={app.id}
            whileTap={{ scale: 0.85 }}
            onClick={() => onOpenApp(app.id)}
            className="flex flex-col items-center gap-1"
          >
            <div
              className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${app.color} flex items-center justify-center text-2xl shadow-lg`}
            >
              {app.icon}
            </div>
            <span className="text-white text-[10px] font-medium truncate w-full text-center">
              {app.name}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Dock */}
      <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-3 flex justify-around">
        {dock.map((app) => (
          <motion.button
            key={`dock-${app.id}`}
            whileTap={{ scale: 0.85 }}
            onClick={() => onOpenApp(app.id)}
            className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${app.color} flex items-center justify-center text-2xl shadow-lg`}
          >
            {app.icon}
          </motion.button>
        ))}
      </div>
    </div>
  );
}

