"use client";

import { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="relative w-[390px] h-[844px] bg-zinc-900 rounded-[54px] border-[8px] border-zinc-800 overflow-hidden shadow-2xl">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[34px] bg-black rounded-b-2xl z-50" />
        {/* Écran */}
        <div className="w-full h-full flex flex-col">
          {/* Status bar */}
          <div className="flex justify-between items-center px-8 pt-3 text-white text-xs font-medium">
            <span>9:41</span>
            <span>📶 🔋</span>
          </div>
          {/* Contenu */}
          <div className="flex-1 overflow-hidden">
            <AnimatePresence mode="wait">{children}</AnimatePresence>
          </div>
          {/* Home indicator */}
          <div className="flex justify-center pb-2">
            <div className="w-[134px] h-[5px] bg-white/30 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

