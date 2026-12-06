"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  TRANSLATIONS,
  type Language,
  type TranslationDictionary,
} from "@/lib/i18n";

export type ThemeMode = "light" | "dark";

interface PreferencesContextValue {
  language: Language;
  theme: ThemeMode;
  setLanguage: (lang: Language) => void;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  t: TranslationDictionary;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);
const PREFS_EVENT = "falcon-prefs-change";
const VALID_LANGUAGES = new Set<Language>(["en", "ar", "de", "fr", "es"]);

function subscribePreferences(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(PREFS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(PREFS_EVENT, callback);
  };
}

interface AppPreferencesProviderProps {
  children: ReactNode;
  defaultTheme?: ThemeMode;
  storagePrefix?: string;
}

export function AppPreferencesProvider({
  children,
  defaultTheme = "light",
  storagePrefix = "falcon-herbs-p1",
}: AppPreferencesProviderProps) {
  const langKey = `${storagePrefix}-lang`;
  const themeKey = `${storagePrefix}-theme`;

  const language = useSyncExternalStore<Language>(
    subscribePreferences,
    () => {
      const saved = window.localStorage.getItem(langKey) as Language | null;
      return saved && VALID_LANGUAGES.has(saved) ? saved : "en";
    },
    () => "en"
  );

  const theme = useSyncExternalStore<ThemeMode>(
    subscribePreferences,
    () => {
      const saved = window.localStorage.getItem(themeKey);
      return saved === "light" || saved === "dark" ? saved : defaultTheme;
    },
    () => defaultTheme
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.style.colorScheme = "dark";
    } else {
      root.classList.remove("dark");
      root.style.colorScheme = "light";
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.dir = language === "ar" ? "rtl" : "ltr";
    root.lang = language;
  }, [language]);

  const setLanguage = useCallback(
    (lang: Language) => {
      window.localStorage.setItem(langKey, lang);
      window.dispatchEvent(new Event(PREFS_EVENT));
    },
    [langKey]
  );

  const setTheme = useCallback(
    (mode: ThemeMode) => {
      window.localStorage.setItem(themeKey, mode);
      window.dispatchEvent(new Event(PREFS_EVENT));
    },
    [themeKey]
  );

  const toggleTheme = useCallback(() => {
    setTheme(theme === "light" ? "dark" : "light");
  }, [theme, setTheme]);

  return (
    <PreferencesContext.Provider
      value={{
        language,
        theme,
        setLanguage,
        setTheme,
        toggleTheme,
        t: TRANSLATIONS[language],
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error("usePreferences must be used inside AppPreferencesProvider");
  }
  return ctx;
}
