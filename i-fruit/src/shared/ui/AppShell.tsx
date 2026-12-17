"use client";

import { ReactNode } from "react";

interface AppShellProps {
  name: string;
  onClose: () => void;
  children: ReactNode;
}

export function AppShell({ name, onClose, children }: AppShellProps) {
  return (
    <div className="h-full flex flex-col bg-zinc-950">
      <button
        onClick={onClose}
        aria-label={`Fermer ${name}`}
        className="text-blue-400 text-sm px-4 py-3 flex items-center gap-1 active:opacity-60"
      >
        ← <span className="capitalize">{name}</span>
      </button>
      <div className="flex-1 overflow-y-auto">{children}</div>
    </div>
  );
}