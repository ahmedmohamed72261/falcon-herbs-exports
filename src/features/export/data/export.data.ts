import type { Language } from "@/lib/i18n";
import type { TraceabilityStage, ExportContainerSpec } from "../types/export.types";

export const TRACEABILITY_INTRO = {
  title: "From Field to Container: End-to-End Batch Traceability",
  lead: "In modern international herb, spice, and seed trade, full transparency is an operational prerequisite. Every Falcon Herbs lot carries a unique Batch ID connecting farm origin, harvest date, laboratory COA, processing stage, and container seal.",
  stats: [
    { label: "Countries Served", value: "45+" },
    { label: "Years Experience", value: "27+" },
    { label: "Traceable Varieties", value: "51+" },
  ],
};

export const PROCESSING_STEPS: TraceabilityStage[] = [
  {
    step: "01",
    title: "Cleaning & Destoning",
    description:
      "Multi-deck vibratory sifters, air aspirators, and gravity destoners remove field dust, stones, and light foreign matter.",
  },
  {
    step: "02",
    title: "Precision Cutting (TBC / Cut & Sifted)",
    description:
      "Uniform leaf and calyx cutting tailored for pyramid tea bags, herbal infusions, and culinary extracts.",
  },
  {
    step: "03",
    title: "Cryogenic & Gentle Milling",
    description:
      "Controlled-temperature grinding preserving volatile essential oils, natural chlorophyll, and spice pungency.",
  },
  {
    step: "04",
    title: "Optical Color Sorting & Metal Detection",
    description:
      "High-speed optical Sortex cameras and rare-earth magnets verify up to 99.5%+ purity on seeds and botanicals.",
  },
  {
    step: "05",
    title: "Hygienic Packing & Lot Sealing",
    description:
      "Packed into food-grade multi-wall kraft bags, PP sacks, or poly-lined cartons with barcoded batch traceability.",
  },
];

export const CONTAINER_SPECS: ExportContainerSpec[] = [
  {
    type: "20ft Standard Container (FCL)",
    capacityHerbs: "5.5 – 7.5 Metric Tons",
    capacitySeeds: "16 – 19 Metric Tons",
    packaging: "10–25 kg Kraft Bags / Cartons (Floor-loaded or Palletized)",
  },
  {
    type: "40ft High Cube Container (HC)",
    capacityHerbs: "12 – 16 Metric Tons",
    capacitySeeds: "24 – 26 Metric Tons",
    packaging: "Kraft Bags, PP Bags, Jumbo Totes (ISPM-15 Heat-Treated Pallets)",
  },
  {
    type: "LCL Sea & Express Air Freight",
    capacityHerbs: "250 kg – 2,000 kg",
    capacitySeeds: "500 kg – 5,000 kg",
    packaging: "Export Palletized Cartons with Full COA & Phytosanitary Docs",
  },
];

export const EXPORT_GALLERY = [
  { image: "/images/categories/herbs.png", label: "Sun-Dried Leaf Herbs" },
  { image: "/images/categories/spices.png", label: "Whole & Ground Spices" },
  { image: "/images/categories/seeds.png", label: "Optical-Sorted Seeds" },
  { image: "/images/categories/Dried_Flowers.png", label: "Whole Dried Flowers" },
  { image: "/images/categories/Botanicals.png", label: "Botanical Extracts Raw" },
  { image: "/images/categories/Legumes.png", label: "Calibrated Legumes" },
];

const EXPORT_LOCALES: Record<
  Language,
  {
    intro: typeof TRACEABILITY_INTRO;
    steps: TraceabilityStage[];
    containers: ExportContainerSpec[];
    galleryLabels: string[];
  }
> = {
  en: {
    intro: TRACEABILITY_INTRO,
    steps: PROCESSING_STEPS,
    containers: CONTAINER_SPECS,
    galleryLabels: EXPORT_GALLERY.map((g) => g.label),
  },
  ar: {
    intro: {
      title: "من الحقل إلى الحاوية: تتبع كامل لكل دفعة",
      lead: "في تجارة الأعشاب والتوابل والبذور الدولية، الشفافية الكاملة شرط أساسي. تحمل كل دفعة من فالكون هيربس رقم تتبع فريد يربط المزرعة وتاريخ الحصاد وشهادة التحليل COA وختم الحاوية.",
      stats: [
        { label: "دولة مستوردة", value: "45+" },
        { label: "سنة خبرة", value: "27+" },
        { label: "صنف قابل للتتبع", value: "51+" },
      ],
    },
    steps: [
      {
        step: "01",
        title: "التنظيف وإزالة الأحجار",
        description: "غرابيل اهتزازية متعددة الطوابق وفواصل هوائية لإزالة الشوائب والأحجار الدقيقة.",
      },
      {
        step: "02",
        title: "القطع الدقيق (TBC / مجروش)",
        description: "تقطيع متجانس للأوراق والزهور يناسب أكياس الشاي والمستخلصات.",
      },
      {
        step: "03",
        title: "الطحن البارد اللطيف",
        description: "طحن بدرجات حرارة مضبوطة للحفاظ على الزيوت الطيارة واللون الأخضر الطبيعي.",
      },
      {
        step: "04",
        title: "الفرز الضوئي وكشف المعادن",
        description: "كاميرات Sortex عالية السرعة ومغناطيسات نادرة لضمان نقاء يصل إلى 99.5%.",
      },
      {
        step: "05",
        title: "التعبئة الصحية وختم الدفعة",
        description: "تعبئة في أكياس كرافت متعددة الطبقات أو كراتين مبطنة مع باركود التتبع.",
      },
    ],
    containers: [
      {
        type: "حاوية 20 قدم قياسية (FCL)",
        capacityHerbs: "5.5 – 7.5 طن متري",
        capacitySeeds: "16 – 19 طن متري",
        packaging: "أكياس كرافت أو كراتين 10–25 كجم (على طبليات أو سائب)",
      },
      {
        type: "حاوية 40 قدم مرتفعة (HC)",
        capacityHerbs: "12 – 16 طن متري",
        capacitySeeds: "24 – 26 طن متري",
        packaging: "أكياس كرافت، أكياس PP، جامبو باج (طبليات ISPM-15)",
      },
      {
        type: "شحن جزئي LCL وشحن جوي سريع",
        capacityHerbs: "250 كجم – 2,000 كجم",
        capacitySeeds: "500 كجم – 5,000 كجم",
        packaging: "كراتين تصدير على طبليات مع COA وشهادة صحية نباتية",
      },
    ],
    galleryLabels: [
      "أعشاب ورقية مجففة بالشمس",
      "توابل كاملة ومطحونة",
      "بذور مفروزة ضوئياً",
      "زهور مجففة كاملة",
      "مواد خام نباتية",
      "بقوليات معايرة",
    ],
  },
  de: {
    intro: {
      title: "Vom Feld zum Container: Lückenlose Chargen-Rückverfolgbarkeit",
      lead: "Im internationalen Handel mit Kräutern, Gewürzen und Saaten ist volle Transparenz Pflicht. Jede Falcon Herbs Charge trägt eine eindeutige Batch-ID von der Farm bis zum Containersiegel.",
      stats: [
        { label: "Belieferte Länder", value: "45+" },
        { label: "Jahre Erfahrung", value: "27+" },
        { label: "Rückverfolgbare Sorten", value: "51+" },
      ],
    },
    steps: [
      {
        step: "01",
        title: "Reinigung & Entsteinung",
        description: "Mehrdeck-Siebe, Windsichter und Entsteiner entfernen Staub und Fremdkörper.",
      },
      {
        step: "02",
        title: "Präzisionsschnitt (TBC / Cut)",
        description: "Gleichmäßiger Schnitt für Teebeutel, Kräutermischungen und Extrakte.",
      },
      {
        step: "03",
        title: "Schonende Vermahlung",
        description: "Temperaturkontrolliertes Mahlen zum Erhalt ätherischer Öle und Farbe.",
      },
      {
        step: "04",
        title: "Optisches Sortex & Metalldetektion",
        description: "Hochgeschwindigkeitskameras und Magnete sichern bis zu 99,5 % Reinheit.",
      },
      {
        step: "05",
        title: "Hygienische Verpackung & Siegel",
        description: "Lebensmittelechte Kraftsäcke oder Kartons mit Barcode-Rückverfolgbarkeit.",
      },
    ],
    containers: [
      {
        type: "20-Fuß-Standardcontainer (FCL)",
        capacityHerbs: "5,5 – 7,5 Tonnen",
        capacitySeeds: "16 – 19 Tonnen",
        packaging: "10–25 kg Kraftsäcke / Kartons (lose oder palettiert)",
      },
      {
        type: "40-Fuß-High-Cube-Container (HC)",
        capacityHerbs: "12 – 16 Tonnen",
        capacitySeeds: "24 – 26 Tonnen",
        packaging: "Kraftsäcke, PP-Säcke, Big Bags (ISPM-15 Paletten)",
      },
      {
        type: "LCL-Seefracht & Express-Luftfracht",
        capacityHerbs: "250 kg – 2.000 kg",
        capacitySeeds: "500 kg – 5.000 kg",
        packaging: "Palettierte Exportkartons inkl. COA & Phytosanitärzeugnis",
      },
    ],
    galleryLabels: [
      "Sonnengetrocknete Blattkräuter",
      "Ganze & gemahlene Gewürze",
      "Optisch sortierte Saaten",
      "Ganze Trockenblumen",
      "Botanische Rohstoffe",
      "Kalibrierte Hülsenfrüchte",
    ],
  },
  fr: {
    intro: {
      title: "Du Champ au Conteneur : Traçabilité Complète des Lots",
      lead: "Dans le commerce mondial des herbes, épices et graines, la transparence totale est indispensable. Chaque lot Falcon Herbs possède un identifiant unique reliant ferme, récolte, certificat COA et scellé conteneur.",
      stats: [
        { label: "Pays Desservis", value: "45+" },
        { label: "Ans d'Expérience", value: "27+" },
        { label: "Variétés Traçables", value: "51+" },
      ],
    },
    steps: [
      {
        step: "01",
        title: "Nettoyage & Épierrage",
        description: "Tamis vibrants multi-étages et séparateurs pneumatiques éliminant poussières et pierres.",
      },
      {
        step: "02",
        title: "Coupe Précise (TBC / Coupé)",
        description: "Coupe homogène adaptée aux infusettes, infusions et extraits.",
      },
      {
        step: "03",
        title: "Mouture Douce Contrôlée",
        description: "Broyage à température maîtrisée préservant huiles essentielles et chlorophylle.",
      },
      {
        step: "04",
        title: "Tri Optique & Détection Métal",
        description: "Caméras Sortex et aimants haute intensité assurant jusqu'à 99,5% de pureté.",
      },
      {
        step: "05",
        title: "Conditionnement & Scellé Lot",
        description: "Sacs kraft alimentaires ou cartons doublés avec code-barres de traçabilité.",
      },
    ],
    containers: [
      {
        type: "Conteneur Standard 20 Pieds (FCL)",
        capacityHerbs: "5,5 – 7,5 Tonnes",
        capacitySeeds: "16 – 19 Tonnes",
        packaging: "Sacs Kraft / Cartons 10–25 kg (Vrac ou Palettisé)",
      },
      {
        type: "Conteneur High Cube 40 Pieds (HC)",
        capacityHerbs: "12 – 16 Tonnes",
        capacitySeeds: "24 – 26 Tonnes",
        packaging: "Sacs Kraft, Sacs PP, Big Bags (Palettes ISPM-15)",
      },
      {
        type: "Fret Maritime LCL & Aérien Express",
        capacityHerbs: "250 kg – 2 000 kg",
        capacitySeeds: "500 kg – 5 000 kg",
        packaging: "Cartons palettisés export avec COA & certificat phytosanitaire",
      },
    ],
    galleryLabels: [
      "Herbes en Feuilles Séchées",
      "Épices Entières & Moulues",
      "Graines Triées Optiquement",
      "Fleurs Séchées Entières",
      "Plantes pour Extraits",
      "Légumineuses Calibrées",
    ],
  },
  es: {
    intro: {
      title: "Del Campo al Contenedor: Trazabilidad Integral de Lotes",
      lead: "En el comercio internacional de hierbas, especias y semillas, la transparencia total es esencial. Cada lote de Falcon Herbs lleva un ID único que conecta origen agrícola, cosecha, COA y sello del contenedor.",
      stats: [
        { label: "Países Atendidos", value: "45+" },
        { label: "Años de Experiencia", value: "27+" },
        { label: "Variedades Trazables", value: "51+" },
      ],
    },
    steps: [
      {
        step: "01",
        title: "Limpieza y Despedregado",
        description: "Tamices vibratorios y aspiración neumática que eliminan polvo e impurezas.",
      },
      {
        step: "02",
        title: "Corte de Precisión (TBC / Cut)",
        description: "Corte uniforme para bolsitas de té, infusiones y extractos culinarios.",
      },
      {
        step: "03",
        title: "Molienda Suave Controlada",
        description: "Molienda a temperatura controlada preservando aceites esenciales y color.",
      },
      {
        step: "04",
        title: "Selección Óptica y Detector de Metales",
        description: "Cámaras Sortex e imanes de tierras raras garantizan hasta 99,5% de pureza.",
      },
      {
        step: "05",
        title: "Empaque Higiénico y Sellado",
        description: "Sacos kraft multicapa o cajas con revestimiento y trazabilidad por código de barras.",
      },
    ],
    containers: [
      {
        type: "Contenedor Estándar 20 Pies (FCL)",
        capacityHerbs: "5,5 – 7,5 Toneladas",
        capacitySeeds: "16 – 19 Toneladas",
        packaging: "Sacos Kraft / Cajas 10–25 kg (Suelto o Paletizado)",
      },
      {
        type: "Contenedor High Cube 40 Pies (HC)",
        capacityHerbs: "12 – 16 Toneladas",
        capacitySeeds: "24 – 26 Toneladas",
        packaging: "Sacos Kraft, Sacos PP, Big Bags (Palets ISPM-15)",
      },
      {
        type: "Carga LCL Marítima y Aérea Express",
        capacityHerbs: "250 kg – 2.000 kg",
        capacitySeeds: "500 kg – 5.000 kg",
        packaging: "Cajas paletizadas con COA completo y certificado fitosanitario",
      },
    ],
    galleryLabels: [
      "Hierbas Secadas al Sol",
      "Especias Enteras y Molidas",
      "Semillas Selección Óptica",
      "Flores Secas Enteras",
      "Botánicos para Extractos",
      "Legumbres Calibradas",
    ],
  },
};

export function getLocalizedExportData(lang: Language) {
  const loc = EXPORT_LOCALES[lang] ?? EXPORT_LOCALES.en;
  return {
    intro: loc.intro,
    steps: loc.steps,
    containers: loc.containers,
    gallery: EXPORT_GALLERY.map((item, idx) => ({
      ...item,
      label: loc.galleryLabels[idx] ?? item.label,
    })),
  };
}
