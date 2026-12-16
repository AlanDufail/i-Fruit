import { create } from "zustand";

interface PhoneState {
  activeApp: string | null;
  openApp: (id: string) => void;
  closeApp: () => void;
}

export const usePhoneStore = create<PhoneState>((set) => ({
  activeApp: null,
  openApp: (id) => set({ activeApp: id }),
  closeApp: () => set({ activeApp: null }),
}));