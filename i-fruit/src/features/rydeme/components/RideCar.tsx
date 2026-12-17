"use client";

import { motion } from "framer-motion";
import type { RideQuote, RideStatus } from "../types";

interface RideCardProps {
  status: RideStatus;
  quote: RideQuote | null;
  onConfirm: () => void;
  onCancel: () => void;
}

export function RideCard({ status, quote, onConfirm, onCancel }: RideCardProps) {
  if (status === "idle" || status === "selecting") {
    return (
      <div className="bg-zinc-900/90 backdrop-blur rounded-2xl p-4 text-center">
        <p className="text-white text-sm">
          {status === "idle"
            ? "Tape sur la carte pour choisir une destination"
            : "En attente…"}
        </p>
      </div>
    );
  }

  if (status === "quoted" && quote) {
    return (
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-zinc-900/95 backdrop-blur rounded-2xl p-4 space-y-3"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white font-semibold text-lg">{quote.vehicle}</p>
            <p className="text-zinc-400 text-xs">
              {quote.distanceKm} km · {quote.durationMin} min
            </p>
          </div>
          <p className="text-green-400 font-bold text-xl">${quote.price.toFixed(2)}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onCancel}
            className="flex-1 bg-zinc-700 text-white rounded-xl py-2.5 text-sm font-medium active:scale-95 transition-transform"
          >
            Annuler
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 bg-green-600 text-white rounded-xl py-2.5 text-sm font-medium active:scale-95 transition-transform"
          >
            Confirmer
          </button>
        </div>
      </motion.div>
    );
  }

  if (status === "waiting") {
    return (
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-zinc-900/95 backdrop-blur rounded-2xl p-4 text-center"
      >
        <div className="flex items-center justify-center gap-2">
          <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse" />
          <p className="text-white text-sm">Cherche un chauffeur…</p>
        </div>
        <p className="text-zinc-400 text-xs mt-1">ETA: ~2 min</p>
      </motion.div>
    );
  }

  if (status === "enRoute" && quote) {
    return (
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-zinc-900/95 backdrop-blur rounded-2xl p-4"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-zinc-700 rounded-full flex items-center justify-center text-xl">
            🚗
          </div>
          <div className="flex-1">
            <p className="text-white text-sm font-medium">En route vers vous</p>
            <p className="text-zinc-400 text-xs">Arrivée dans {quote.etaMin} min</p>
          </div>
          <p className="text-green-400 font-bold">${quote.price.toFixed(2)}</p>
        </div>
      </motion.div>
    );
  }

  return null;
}   