"use client";

import { lazy, Suspense } from "react";
import { PhoneFrame } from "../features/phone/PhoneFrame";
import { HomeScreen } from "@/features/phone/HomeScreen";
import { usePhoneStore } from "@/features/phone/usePhoneStore";
import { AppShell } from "@/shared/ui/AppShell";
import type { AppId } from "@/types";

// Lazy loading par app
const APPS_MAP: Record<AppId, React.LazyExoticComponent<React.ComponentType>> = {
  snapmatic: lazy(() => import("@/features/snapmatic/SnapmaticApp")),
//  whatup: lazy(() => import("@/features/whatup/WhatUpApp")),
//  rydeme: lazy(() => import("@/features/rydeme/RydeMeApp")),
//  waink: lazy(() => import("@/features/waink/WainkApp")),
//  contacts: lazy(() => import("@/features/contacts/ContactsApp")),
//  news: lazy(() => import("@/features/news/NewsApp")),
};

function AppLoader() {
  return (
    <div className="h-full flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default function Home() {
  const { activeApp, openApp, closeApp } = usePhoneStore();

  return (
    <PhoneFrame>
      {activeApp === null ? (
        <HomeScreen onOpenApp={openApp} />
      ) : (
        <AppShell name={activeApp} onClose={closeApp}>
          <Suspense fallback={<AppLoader />}>
            {(() => {
              const AppComponent = APPS_MAP[activeApp];
              return <AppComponent />;
            })()}
          </Suspense>
        </AppShell>
      )}
    </PhoneFrame>
  );
}