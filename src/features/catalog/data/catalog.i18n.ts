import type { Language } from "@/lib/i18n";
import type { Category, CategorySlug, Product } from "../types/catalog.types";

type LocalizedCategoryMeta = {
  name: string;
  tagline: string;
  description: string;
};

const CATEGORY_TEXT: Record<CategorySlug, Record<Language, LocalizedCategoryMeta>> = {
  herbs: {
    en: {
      name: "Herbs",
      tagline: "Sun-dried aromatic leaves",
      description:
        "Hand-harvested Egyptian basil, peppermint, spearmint, marjoram, oregano, thyme, parsley, and sage processed under strict food-safety standards.",
    },
    ar: {
      name: "الأعشاب",
      tagline: "أوراق عطرية مجففة بالشمس",
      description:
        "ريحان مصري ونعناع فلفلي وبلدي وبردقوش وأوريجانو وزعتر وبقدونس ومريمية محصودة يدوياً ومعالجة وفق أعلى معايير سلامة الغذاء.",
    },
    de: {
      name: "Kräuter",
      tagline: "Sonnengetrocknete aromatische Blätter",
      description:
        "Handgeerntetes ägyptisches Basilikum, Pfefferminze, Krauseminze, Majoran, Oregano, Thymian, Petersilie und Salbei nach strengen Standards.",
    },
    fr: {
      name: "Herbes",
      tagline: "Feuilles aromatiques séchées au soleil",
      description:
        "Basilic égyptien, menthe poivrée, menthe verte, marjolaine, origan, thym, persil et sauge récoltés à la main selon des normes strictes.",
    },
    es: {
      name: "Hierbas",
      tagline: "Hojas aromáticas secadas al sol",
      description:
        "Albahaca egipcia, menta piperita, hierbabuena, mejorana, orégano, tomillo, perejil y salvia cosechadas a mano bajo estrictas normas.",
    },
  },
  spices: {
    en: {
      name: "Spices",
      tagline: "Rich essential oils & aroma",
      description:
        "Whole and milled culinary spices including cumin, coriander, chili, garlic, onion, ginger, cinnamon, cloves, and dried black & yellow lemons.",
    },
    ar: {
      name: "التوابل",
      tagline: "زيوت عطرية غنية ونكهة أصيلة",
      description:
        "توابل طهي كاملة ومطحونة تشمل الكمون والكزبرة والشطة والثوم والبصل المجفف والزنجبيل والقرفة والقرنفل والليمون الأسود والأصفر المجفف.",
    },
    de: {
      name: "Gewürze",
      tagline: "Reiche ätherische Öle & Aroma",
      description:
        "Ganze und vermahlene Gewürze wie Kreuzkümmel, Koriander, Chili, Knoblauch, Zwiebel, Ingwer, Zimt, Nelken sowie getrocknete Limetten.",
    },
    fr: {
      name: "Épices",
      tagline: "Riches en huiles essentielles",
      description:
        "Épices entières et moulues : cumin, coriandre, piment, ail, oignon, gingembre, cannelle, clous de girofle et citrons séchés.",
    },
    es: {
      name: "Especias",
      tagline: "Ricos aceites esenciales y aroma",
      description:
        "Especias enteras y molidas como comino, cilantro, chile, ajo, cebolla, jengibre, canela, clavo y limones secos negros y amarillos.",
    },
  },
  seeds: {
    en: {
      name: "Seeds",
      tagline: "High-purity sorted oilseeds",
      description:
        "Machine-cleaned and optical-sorted anise, fennel, caraway, fenugreek, nigella sativa, flax, celery, dill, golden sesame, and white sesame seeds.",
    },
    ar: {
      name: "البذور",
      tagline: "بذور مفروزة ضوئياً عالية النقاء",
      description:
        "بذور يانسون وشمر وكراوية وحلبة وحبة البركة وبذر الكتان وبذور الكرفس والشبت والسمسم الذهبي والأبيض منظفة ومفروزة آلياً.",
    },
    de: {
      name: "Saaten",
      tagline: "Optisch sortierte Reinsaaten",
      description:
        "Maschinengereinigter und optisch sortierter Anis, Fenchel, Kümmel, Bockshornklee, Schwarzkümmel, Leinsamen, Selleriesaat, Dill und Sesam.",
    },
    fr: {
      name: "Graines",
      tagline: "Graines oléagineuses haute pureté",
      description:
        "Anis, fenouil, carvi, fenugrec, nigelle, lin, céleri, aneth, sésame doré et sésame blanc nettoyés et triés optiquement.",
    },
    es: {
      name: "Semillas",
      tagline: "Semillas seleccionadas de alta pureza",
      description:
        "Anís, hinojo, alcaravea, fenogreco, semilla negra, lino, apio, eneldo, sésamo dorado y sésamo blanco limpios y seleccionados ópticamente.",
    },
  },
  "dried-flowers": {
    en: {
      name: "Dried Flowers",
      tagline: "Vibrant petals & whole blossoms",
      description:
        "Whole and sifted chamomile flowers, crimson hibiscus calyces, golden calendula petals, rose buds, and verbascum for teas and extracts.",
    },
    ar: {
      name: "الزهور المجففة",
      tagline: "بتلات زاهية وأزهار كاملة",
      description:
        "أزهار البابونج الكاملة، وكركديه أسوان القرمزي، وبتلات الكالينديولا الذهبية، وأزرار الورد الجوري، والبوصير للشاي والمستخلصات.",
    },
    de: {
      name: "Trockenblumen",
      tagline: "Leuchtende Blüten & ganze Köpfe",
      description:
        "Ganze und gesiebte Kamillenblüten, roter Hibiskus, goldene Ringelblumenblätter, Rosenknospen und Königskerze für Tees und Extrakte.",
    },
    fr: {
      name: "Fleurs Séchées",
      tagline: "Pétales éclatants & fleurs entières",
      description:
        "Fleurs de camomille entières, calices d'hibiscus pourpre, pétales de calendula dorés, boutons de rose et bouillon-blanc pour infusions.",
    },
    es: {
      name: "Flores Secas",
      tagline: "Pétalos vibrantes y flores enteras",
      description:
        "Flores enteras de manzanilla, cálices de hibisco carmesí, pétalos de caléndula, capullos de rosa y gordolobo para infusiones.",
    },
  },
  botanicals: {
    en: {
      name: "Botanicals",
      tagline: "Traditional wellness & infusions",
      description:
        "Echinacea, moringa, liquorice root, henna, senna makki, lemongrass, and rose of Jericho sourced with full lot traceability.",
    },
    ar: {
      name: "النباتات الطبية",
      tagline: "نباتات تقليدية للعافية والمشروبات",
      description:
        "الإخناسيا والمورينجا وعرق السوس والحناء والسنامكي وحشيشة الليمون وكف مريم بتتبع كامل لكل دفعة.",
    },
    de: {
      name: "Botanicals",
      tagline: "Traditionelle Heilpflanzen & Aufgüsse",
      description:
        "Echinacea, Moringa, Süßholzwurzel, Henna, Sennesblätter, Zitronengras und Rose von Jericho mit voller Chargenrückverfolgbarkeit.",
    },
    fr: {
      name: "Plantes Médicinales",
      tagline: "Bien-être traditionnel & infusions",
      description:
        "Échinacée, moringa, racine de réglisse, henné, séné, citronnelle et rose de Jéricho avec traçabilité complète des lots.",
    },
    es: {
      name: "Botánicos",
      tagline: "Bienestar tradicional e infusiones",
      description:
        "Equinácea, moringa, raíz de regaliz, henna, sen, hierba limón y rosa de Jericó con trazabilidad completa por lote.",
    },
  },
  legumes: {
    en: {
      name: "Legumes",
      tagline: "Export-grade pulses & beans",
      description:
        "Calibrated Egyptian chickpeas, lentils, and white beans sorted for uniform size, low moisture, and international food-grade purity.",
    },
    ar: {
      name: "البقوليات",
      tagline: "حبوب وبقوليات بمعايير التصدير",
      description:
        "حمص مصري معاير وعدس وفاصوليا بيضاء مفروزة للحجم المتجانس والرطوبة المنخفضة ونقاء التصدير العالمي.",
    },
    de: {
      name: "Hülsenfrüchte",
      tagline: "Sortierte Export-Hülsenfrüchte",
      description:
        "Kalibrierte ägyptische Kichererbsen, Linsen und weiße Bohnen sortiert nach gleichmäßiger Größe und geringer Restfeuchte.",
    },
    fr: {
      name: "Légumineuses",
      tagline: "Légumes secs calibrés export",
      description:
        "Pois chiches égyptiens calibrés, lentilles et haricots blancs triés pour une taille uniforme et une pureté alimentaire optimale.",
    },
    es: {
      name: "Legumbres",
      tagline: "Legumbres calibradas de exportación",
      description:
        "Garbanzos egipcios calibrados, lentejas y alubias blancas seleccionadas por tamaño uniforme y pureza alimentaria.",
    },
  },
};

const PRODUCT_NAMES: Record<string, Partial<Record<Language, string>>> = {
  basil: { ar: "ريحان حلو", de: "Süßes Basilikum", fr: "Basilic Doux", es: "Albahaca Dulce" },
  peppermint: { ar: "نعناع فلفلي", de: "Pfefferminze", fr: "Menthe Poivrée", es: "Menta Piperita" },
  spearmint: { ar: "نعناع بلدي", de: "Krauseminze", fr: "Menthe Verte", es: "Hierbabuena" },
  marjoram: { ar: "بردقوش", de: "Majoran", fr: "Marjolaine", es: "Mejorana" },
  oregano: { ar: "أوريجانو", de: "Oregano", fr: "Origan", es: "Orégano" },
  thyme: { ar: "زعتر", de: "Thymian", fr: "Thym", es: "Tomillo" },
  rosemary: { ar: "إكليل الجبل (روزماري)", de: "Rosmarin", fr: "Romarin", es: "Romero" },
  sage: { ar: "مريمية", de: "Salbei", fr: "Sauge", es: "Salvia" },
  parsley: { ar: "بقدونس مجفف", de: "Petersilie", fr: "Persil", es: "Perejil" },
  dill: { ar: "شبت مجفف", de: "Dillspitzen", fr: "Aneth", es: "Eneldo" },
  cilantro: { ar: "أوراق كزبرة", de: "Korianderblätter", fr: "Feuilles de Coriandre", es: "Hojas de Cilantro" },
  celery: { ar: "أوراق كرفس", de: "Sellerieblätter", fr: "Feuilles de Céleri", es: "Hojas de Apio" },
  bay_leaves: { ar: "ورق لورا (غار)", de: "Lorbeerblätter", fr: "Feuilles de Laurier", es: "Hojas de Laurel" },
  melissa_lemon_balm: { ar: "ميليسا (بلسم الليمون)", de: "Zitronenmelisse", fr: "Mélisse Citronnelle", es: "Melisa (Toronjil)" },
  molokhia: { ar: "ملوخية مجففة", de: "Molokhia-Blätter", fr: "Feuilles de Molokhia", es: "Hojas de Molokhia" },
  lemon_grass: { ar: "حشيشة الليمون", de: "Zitronengras", fr: "Citronnelle", es: "Hierba Limón" },
  cumin: { ar: "كمون كامل ومطحون", de: "Kreuzkümmel", fr: "Cumin Entier & Moulu", es: "Comino Entero y Molido" },
  coriander: { ar: "كزبرة", de: "Koriander", fr: "Coriandre", es: "Cilantro en Grano" },
  chili: { ar: "فلفل حار (شطة)", de: "Roter Chili", fr: "Piment Rouge", es: "Chile Rojo" },
  garlic: { ar: "ثوم مجفف", de: "Getrockneter Knoblauch", fr: "Ail Déshydraté", es: "Ajo Deshidratado" },
  onion: { ar: "بصل مجفف", de: "Getrocknete Zwiebel", fr: "Oignon Déshydraté", es: "Cebolla Deshidratada" },
  ginger: { ar: "زنجبيل مجفف", de: "Getrockneter Ingwer", fr: "Gingembre Séché", es: "Jengibre Seco" },
  cinnamon: { ar: "قرفة", de: "Zimt", fr: "Cannelle", es: "Canela" },
  clove: { ar: "قرنفل كامل", de: "Gewürznelken", fr: "Clous de Girofle", es: "Clavo de Olor" },
  dried_black_lemon: { ar: "ليمون أسود مجفف (لومي)", de: "Schwarze Limette (Loomi)", fr: "Citron Noir Séché", es: "Limón Negro Seco" },
  yellow_lemon_dried: { ar: "ليمون أصفر مجفف", de: "Gelbe Trockenzitrone", fr: "Citron Jaune Séché", es: "Limón Amarillo Seco" },
  anise: { ar: "بذور يانسون", de: "Anissamen", fr: "Graines d'Anis", es: "Semillas de Anís" },
  fennel: { ar: "بذور شمر", de: "Fenchelsamen", fr: "Graines de Fenouil", es: "Semillas de Hinojo" },
  caraway: { ar: "بذور كراوية", de: "Kümmel", fr: "Graines de Carvi", es: "Semillas de Alcaravea" },
  cumin_seed: { ar: "بذور كمون (نقاء 99%)", de: "Kreuzkümmelsamen (99%)", fr: "Graines de Cumin (99%)", es: "Semillas de Comino (99%)" },
  fenugreek: { ar: "بذور حلبة", de: "Bockshornkleesamen", fr: "Graines de Fenugrec", es: "Semillas de Fenogreco" },
  nigella_sativa: { ar: "حبة البركة (الحبة السوداء)", de: "Schwarzkümmel (Nigella)", fr: "Graines de Nigelle", es: "Semilla Negra (Nigella)" },
  flax_seeds: { ar: "بذور الكتان", de: "Leinsamen", fr: "Graines de Lin", es: "Semillas de Lino" },
  golden_sesame: { ar: "سمسم ذهبي", de: "Goldener Sesam", fr: "Sésame Doré", es: "Sésamo Dorado" },
  white_sesame: { ar: "سمسم أبيض مقشور", de: "Weißer Sesam", fr: "Sésame Blanc Décortiqué", es: "Sésamo Blanco Descortezado" },
  celery_seeds: { ar: "بذور كرفس", de: "Selleriesamen", fr: "Graines de Céleri", es: "Semillas de Apio" },
  dill_seeds: { ar: "بذور شبت", de: "Dillsamen", fr: "Graines d'Aneth", es: "Semillas de Eneldo" },
  chamomile: { ar: "أزهار البابونج", de: "Kamillenblüten", fr: "Fleurs de Camomille", es: "Flores de Manzanilla" },
  hibiscus: { ar: "أزهار الكركديه", de: "Hibiskusblüten", fr: "Fleurs d'Hibiscus", es: "Flores de Hibisco" },
  calendula: { ar: "كالينديولا (أذريون)", de: "Ringelblume (Calendula)", fr: "Fleurs de Calendula", es: "Caléndula" },
  rose_bud: { ar: "أزرار الورد المجففة", de: "Getrocknete Rosenknospen", fr: "Boutons de Rose Séchés", es: "Capullos de Rosa Secos" },
  verbascum: { ar: "بوصير (مولين)", de: "Königskerze (Verbascum)", fr: "Bouillon-Blanc (Verbascum)", es: "Gordolobo (Verbascum)" },
  moringa: { ar: "أوراق المورينجا", de: "Moringablätter", fr: "Feuilles de Moringa", es: "Hojas de Moringa" },
  echinacea: { ar: "إخناسيا", de: "Echinacea", fr: "Échinacée", es: "Equinácea" },
  liquorice: { ar: "جذور عرق السوس", de: "Süßholzwurzel", fr: "Racine de Réglisse", es: "Raíz de Regaliz" },
  senna_makki: { ar: "سنامكي", de: "Sennesblätter (Senna)", fr: "Séné (Senna Makki)", es: "Sen (Senna Makki)" },
  henna: { ar: "حناء طبيعية", de: "Natürliches Henna", fr: "Henné Naturel", es: "Henna Natural" },
  anastatica_hierochuntica: { ar: "كف مريم (وردة أريحا)", de: "Rose von Jericho", fr: "Rose de Jéricho", es: "Rosa de Jericó" },
  chickpeas: { ar: "حمص مصري", de: "Ägyptische Kichererbsen", fr: "Pois Chiches Égyptiens", es: "Garbanzos Egipcios" },
  lentils: { ar: "عدس أحمر وكامل", de: "Rote & Ganze Linsen", fr: "Lentilles Rouges & Entières", es: "Lentejas Rojas y Enteras" },
  white_beans: { ar: "فاصوليا بيضاء", de: "Weiße Bohnen", fr: "Haricots Blancs", es: "Alubias Blancas" },
};

export function localizeCategory(category: Category, lang: Language): Category {
  const meta = CATEGORY_TEXT[category.slug]?.[lang] ?? CATEGORY_TEXT[category.slug]?.en;
  if (!meta) return category;
  return {
    ...category,
    name: meta.name,
    tagline: meta.tagline,
    description: meta.description,
  };
}

export function getCategoryLabel(slug: CategorySlug, lang: Language): string {
  return CATEGORY_TEXT[slug]?.[lang]?.name ?? CATEGORY_TEXT[slug]?.en?.name ?? slug;
}

export function localizeProduct(product: Product, lang: Language): Product {
  const localizedName = PRODUCT_NAMES[product.slug]?.[lang] ?? product.name;
  return {
    ...product,
    name: localizedName,
  };
}
