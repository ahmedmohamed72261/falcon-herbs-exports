import type { Language } from "@/lib/i18n";

export interface CatalogEdition {
  id: string;
  version: string;
  title: string;
  description: string;
  coverImage: string;
  highlights: string[];
  categoryFilter: string;
}

const EDITIONS_BY_LANG: Record<Language, CatalogEdition[]> = {
  en: [
    {
      id: "ed-2026-main",
      version: "2026 Edition",
      title: "Complete Egyptian Herbs, Spices & Seeds Portfolio",
      description:
        "Full export catalog covering 51+ organic and conventional varieties with cut sizes, moisture limits, packaging weights, and FCL capacities.",
      coverImage: "/images/categories/herbs.png",
      highlights: ["16 Culinary Herbs", "10 Aromatic Spices", "11 Sorted Seeds"],
      categoryFilter: "all",
    },
    {
      id: "ed-2026-tea",
      version: "Tea & Infusion Spec",
      title: "Dried Flowers, Botanicals & TBC Tea-Bag Cut Catalog",
      description:
        "Dedicated specification book for herbal tea blenders featuring whole-head chamomile, Aswan hibiscus, calendula, lemon balm, and rose buds.",
      coverImage: "/images/categories/Dried_Flowers.png",
      highlights: ["Whole Chamomile", "Crimson Hibiscus", "TBC 1–3 mm Cuts"],
      categoryFilter: "dried-flowers",
    },
  ],
  ar: [
    {
      id: "ed-2026-main",
      version: "إصدار 2026",
      title: "الدليل الكامل للأعشاب والتوابل والبذور المصرية",
      description:
        "كتالوج التصدير الكامل الذي يغطي أكثر من 51 صنفاً عضوياً وتقليدياً مع مقاسات القطع وحدود الرطوبة وأوزان التعبئة وسعات الحاويات.",
      coverImage: "/images/categories/herbs.png",
      highlights: ["16 عشباً عطرياً", "10 توابل كاملة", "11 نوع بذور مفروزة"],
      categoryFilter: "all",
    },
    {
      id: "ed-2026-tea",
      version: "مواصفات الشاي والمشروبات",
      title: "كتالوج الزهور المجففة والنباتات ومقاسات أكياس الشاي TBC",
      description:
        "كتيب مواصفات مخصص لشركات خلط الشاي العشبي يضم البابونج الكامل والكركديه الأسواني والكالينديولا والميليسا وأزرار الورد.",
      coverImage: "/images/categories/Dried_Flowers.png",
      highlights: ["بابونج كامل الرأس", "كركديه قرمزي", "قطع TBC 1–3 مم"],
      categoryFilter: "dried-flowers",
    },
  ],
  de: [
    {
      id: "ed-2026-main",
      version: "Ausgabe 2026",
      title: "Gesamtportfolio Ägyptische Kräuter, Gewürze & Saaten",
      description:
        "Vollständiger Exportkatalog mit 51+ Bio- und konventionellen Sorten inkl. Schnittgrößen, Feuchtegrenzen, Gewichten und FCL-Kapazitäten.",
      coverImage: "/images/categories/herbs.png",
      highlights: ["16 Küchenkräuter", "10 Gewürze", "11 Sortierte Saaten"],
      categoryFilter: "all",
    },
    {
      id: "ed-2026-tea",
      version: "Tee- & Aufguss-Spez.",
      title: "Katalog Trockenblumen, Botanicals & TBC-Teebeutelschnitt",
      description:
        "Spezielles Handbuch für Teemischer mit ganzer Kamille, Assuan-Hibiskus, Calendula, Melisse und Rosenknospen.",
      coverImage: "/images/categories/Dried_Flowers.png",
      highlights: ["Ganze Kamille", "Roter Hibiskus", "TBC 1–3 mm Schnitt"],
      categoryFilter: "dried-flowers",
    },
  ],
  fr: [
    {
      id: "ed-2026-main",
      version: "Édition 2026",
      title: "Portefeuille Complet Herbes, Épices & Graines d'Égypte",
      description:
        "Catalogue export complet couvrant 51+ variétés bio et conventionnelles avec coupes, seuils d'humidité, poids et capacités FCL.",
      coverImage: "/images/categories/herbs.png",
      highlights: ["16 Herbes Culinaires", "10 Épices", "11 Graines Triées"],
      categoryFilter: "all",
    },
    {
      id: "ed-2026-tea",
      version: "Spéc. Thé & Infusion",
      title: "Catalogue Fleurs Séchées, Plantes & Coupes Infusettes TBC",
      description:
        "Recueil technique pour assembleurs de thés : camomille entière, hibiscus d'Assouan, calendula, mélisse et boutons de rose.",
      coverImage: "/images/categories/Dried_Flowers.png",
      highlights: ["Camomille Entière", "Hibiscus Pourpre", "Coupe TBC 1–3 mm"],
      categoryFilter: "dried-flowers",
    },
  ],
  es: [
    {
      id: "ed-2026-main",
      version: "Edición 2026",
      title: "Portafolio Completo de Hierbas, Especias y Semillas Egipcias",
      description:
        "Catálogo completo con 51+ variedades orgánicas y convencionales incluyendo cortes, límites de humedad, pesos y capacidades FCL.",
      coverImage: "/images/categories/herbs.png",
      highlights: ["16 Hierbas Culinarias", "10 Especias", "11 Semillas Seleccionadas"],
      categoryFilter: "all",
    },
    {
      id: "ed-2026-tea",
      version: "Espec. Té e Infusión",
      title: "Catálogo de Flores Secas, Botánicos y Corte TBC para Té",
      description:
        "Manual técnico para mezcladores de té con manzanilla entera, hibisco de Asuán, caléndula, melisa y capullos de rosa.",
      coverImage: "/images/categories/Dried_Flowers.png",
      highlights: ["Manzanilla Entera", "Hibisco Carmesí", "Corte TBC 1–3 mm"],
      categoryFilter: "dried-flowers",
    },
  ],
};

export function getLocalizedCatalogEditions(
  lang: Language,
  variant: "p1" | "p2" = "p1"
): CatalogEdition[] {
  const list = EDITIONS_BY_LANG[lang] ?? EDITIONS_BY_LANG.en;
  if (variant === "p2") {
    return list.map((item, idx) => ({
      ...item,
      coverImage:
        idx === 0 ? "/images/categories/seeds.png" : "/images/categories/Botanicals.png",
    }));
  }
  return list;
}
