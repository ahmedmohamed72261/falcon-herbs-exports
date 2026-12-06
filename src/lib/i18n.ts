import { en } from "./locales/en";
import { ar } from "./locales/ar";
import { de } from "./locales/de";
import { fr } from "./locales/fr";
import { es } from "./locales/es";
import type { Language, TranslationDictionary } from "./locales/types";

export { LANGUAGES_LIST } from "./locales/types";
export type { Language, LanguageOption, TranslationDictionary } from "./locales/types";

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en,
  ar,
  de,
  fr,
  es,
};
