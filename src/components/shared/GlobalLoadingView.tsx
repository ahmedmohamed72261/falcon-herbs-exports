"use client";

import Image from "next/image";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";
import type { Language } from "@/lib/i18n";

const LOADING_COPY: Record<Language, { title: string; subtitle: string }> = {
  en: {
    title: "Falcon Herbs",
    subtitle: "Preparing botanical catalog...",
  },
  ar: {
    title: "فالكون هيربس",
    subtitle: "جاري تحميل المحتوى النباتي...",
  },
  de: {
    title: "Falcon Herbs",
    subtitle: "Botanischer Katalog wird geladen...",
  },
  fr: {
    title: "Falcon Herbs",
    subtitle: "Chargement du catalogue botanique...",
  },
  es: {
    title: "Falcon Herbs",
    subtitle: "Cargando catálogo botánico...",
  },
};

export function GlobalLoadingView() {
  const { language } = usePreferences();
  const copy = LOADING_COPY[language] ?? LOADING_COPY.en;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-[#f3f1e7]/95 px-4 backdrop-blur-2xl dark:bg-[#12180e]/95">
      <div className="glass-teal flex flex-col items-center rounded-[2rem] px-10 py-10 text-center">
        <div className="relative flex h-20 w-20 items-center justify-center">
          <span className="absolute inset-0 animate-spin rounded-full border-2 border-[#c89b3c]/25 border-t-[#c89b3c]" />
          <span
            className="absolute inset-2 animate-spin rounded-full border-2 border-[#4c7c29]/25 border-b-[#4c7c29]"
            style={{ animationDirection: "reverse", animationDuration: "1.4s" }}
          />
          <div className="relative h-10 w-10 overflow-hidden rounded-full bg-white p-1 shadow-sm">
            <Image
              src="/images/falcon-herbs-logo.jpg"
              alt="Falcon Herbs"
              fill
              sizes="40px"
              className="object-contain"
            />
          </div>
        </div>
        <p className="mt-5 font-display text-lg font-extrabold text-ink">
          {copy.title}
        </p>
        <p className="mt-1 animate-pulse text-xs font-bold uppercase tracking-[0.16em] text-[#4c7c29] dark:text-[#e0b455]">
          {copy.subtitle}
        </p>
      </div>
    </div>
  );
}
