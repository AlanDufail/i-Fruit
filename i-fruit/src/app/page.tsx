"use client";

import { PhoneFrame } from "./components/PhoneFrame";
import { HomeScreen } from "./components/HomeScreen";
import { usePhoneStore } from "./store/usePhoneStore";

export default function Home() {
  const { activeApp, openApp, closeApp } = usePhoneStore();

  return (
    <PhoneFrame>
      {activeApp === null ? (
        <HomeScreen onOpenApp={openApp} />
      ) : (
        <AppPlaceholder name={activeApp} onClose={closeApp} />
      )}
    </PhoneFrame>
  );
}

function AppPlaceholder({ name, onClose }: { name: string; onClose: () => void }) {
  return (
    <div className="h-full flex flex-col bg-zinc-950">
      {/* Barre de retour */}
      <button
        onClick={onClose}
        className="text-blue-400 text-sm px-4 py-3 flex items-center gap-1"
      >
        ← <span className="capitalize">{name}</span>
      </button>
      <div className="flex-1 flex items-center justify-center text-white/40 text-sm">
        App {name} — à implémenter
      </div>
    </div>
  );
}