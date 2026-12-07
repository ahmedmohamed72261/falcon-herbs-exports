"use client";

import { useState, useRef, useEffect } from "react";
import { Globe, ChevronDown, Check } from "lucide-react";
import { LANGUAGES_LIST } from "@/lib/i18n";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function LanguageDropdown({ darkSurface = false }: { darkSurface?: boolean }) {
  const [open, setOpen] = useState(false);
  const { language, setLanguage, t } = usePreferences();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const currentLang =
    LANGUAGES_LIST.find((entry) => entry.code === language) ?? LANGUAGES_LIST[0];

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={t.controls.switchLanguage}
        className={`inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2.5 text-[11px] font-extrabold transition sm:h-9 sm:gap-1.5 sm:px-3 sm:text-xs ${
          darkSurface
            ? "border-white/20 bg-white/10 text-white hover:border-[#c89b3c] hover:bg-[#c89b3c] hover:text-[#12180e]"
            : "border-ink/15 bg-surface text-ink hover:border-gold hover:bg-gold hover:text-[#12180e] dark:border-white/15 dark:bg-white/10 dark:text-[#f6f4ec] dark:hover:bg-[#c89b3c] dark:hover:text-[#12180e]"
        }`}
      >
        <Globe className="hidden h-3.5 w-3.5 shrink-0 min-[400px]:inline-block" />
        <span>
          {currentLang.flag} {currentLang.short}
        </span>
        <ChevronDown
          className={`h-3 w-3 shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          className={`absolute top-full z-50 mt-2 w-44 overflow-hidden rounded-xl border border-[#102116]/10 bg-white p-1.5 shadow-2xl backdrop-blur-xl dark:border-white/15 dark:bg-[#0d1b12] ${
            language === "ar" ? "left-0" : "right-0"
          }`}
        >
          {LANGUAGES_LIST.map((lang) => {
            const active = language === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => {
                  setLanguage(lang.code);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-start text-xs font-semibold transition ${
                  active
                    ? "bg-[#2d6a4f]/15 font-extrabold text-[#2d6a4f] dark:bg-[#d6a757]/20 dark:text-[#d6a757]"
                    : "text-[#102116] hover:bg-[#eef4ed] dark:text-[#f8f1dc] dark:hover:bg-white/10"
                }`}
              >
                <span className="flex items-center gap-2">
                  <span>{lang.flag}</span>
                  <span>{lang.label}</span>
                </span>
                {active && (
                  <Check className="h-3.5 w-3.5 text-[#2d6a4f] dark:text-[#d6a757]" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function MobileLanguagePills() {
  const { language, setLanguage, t } = usePreferences();

  return (
    <div className="mt-4 border-t border-black/10 pt-4 dark:border-white/15">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-body">
        {t.languageLabel} / اللغة
      </p>
      <div className="grid grid-cols-5 gap-1.5">
        {LANGUAGES_LIST.map((lang) => {
          const active = language === lang.code;
          return (
            <button
              key={lang.code}
              type="button"
              onClick={() => setLanguage(lang.code)}
              className={`flex flex-col items-center justify-center rounded-xl py-2 text-xs font-bold transition ${
                active
                  ? "bg-[#d6a757] text-[#102116] shadow-sm"
                  : "border border-black/10 bg-black/5 text-ink dark:border-white/15 dark:bg-white/10 dark:text-white"
              }`}
            >
              <span className="text-sm">{lang.flag}</span>
              <span className="mt-0.5 text-[11px]">{lang.short}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
