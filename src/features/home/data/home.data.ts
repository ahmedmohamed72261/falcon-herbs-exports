import type { Language } from "@/lib/i18n";

export interface BannerTwoSlide {
  id: string;
  titleLight: string;
  titleBold: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
}

export interface ProcessTab {
  id: string;
  stepLabel: string;
  tabTitle: string;
  heading: string;
  description: string;
  bullets: string[];
}

export interface SpecialistCard {
  name: string;
  role: string;
  specialtyImage: string;
}

export const BANNER_TWO_SLIDES: BannerTwoSlide[] = [
  {
    id: "b2-1",
    titleLight: "Falcon",
    titleBold: "Herbs",
    description:
      "Nature's Goodness, Our Priority — Direct Egyptian growers and certified processors of pure organic herbs, aromatic spices, and botanical seeds.",
    ctaLabel: "Discover Catalog",
    ctaHref: "/products",
    image: "/images/ai/hero-2.jpg",
  },
  {
    id: "b2-2",
    titleLight: "Pure",
    titleBold: "Botanicals",
    description:
      "Hand-picked chamomile, crimson hibiscus, calendula petals, and whole aromatic seeds sorted to 99.5% purity for global food & tea brands.",
    ctaLabel: "Explore Flowers",
    ctaHref: "/products?category=dried-flowers",
    image: "/images/categories/Dried_Flowers.png",
  },
  {
    id: "b2-3",
    titleLight: "Certified",
    titleBold: "Harvest",
    description:
      "Audited under BRCGS, FSSC 22000, ISO 22000, IFS Food, FDA, Halal, Kosher, and USDA Organic standards with full batch COA documentation.",
    ctaLabel: "View Certificates",
    ctaHref: "/certificates",
    image: "/images/categories/Legumes.png",
  },
];

export const ORDER_PROCESS_TABS: ProcessTab[] = [
  {
    id: "process-1",
    stepLabel: "Process - 01",
    tabTitle: "Direct Container Export",
    heading: "FCL & Air Freight Straight From Facility",
    description:
      "Ideal for spice mills, tea packers, and ingredient distributors sourcing full 20ft/40ft containers or consolidated palletized lots with complete export paperwork.",
    bullets: [
      "Pre-shipment batch samples & ISO 17025 lab COA approval",
      "Fumigation-free steam cleaning, phytosanitary & EUR.1 documentation",
    ],
  },
  {
    id: "process-2",
    stepLabel: "Process - 02",
    tabTitle: "Custom Cut & Private Label",
    heading: "Tailored Mesh Sizing & Packaging Specs",
    description:
      "Precision cutting, rubbing, sifting, and milling calibrated to your production line—from tea-bag cut (TBC) herbs to fine culinary spice powders.",
    bullets: [
      "Custom mesh sizing (whole, crushed, TBC, rubbed, or ground)",
      "Multi-wall kraft bags, poly-lined cartons, or private-label totes",
    ],
  },
];

const PROCESS_LOCALES: Record<Language, ProcessTab[]> = {
  en: ORDER_PROCESS_TABS,
  ar: [
    {
      id: "process-1",
      stepLabel: "المرحلة - 01",
      tabTitle: "التصدير المباشر بالحاويات",
      heading: "شحن بحري FCL وجوي مباشرة من المصنع",
      description:
        "مثالي لمطاحن التوابل ومصانع الشاي والموزعين الباحثين عن حاويات كاملة 20/40 قدم أو شحنات مجمعة بمستندات تصدير كاملة.",
      bullets: [
        "عينات قبل الشحن واعتماد شهادة التحليل ISO 17025",
        "تنظيف بالبخار خالٍ من التبخير الكيميائي وشهادة صحية نباتية و EUR.1",
      ],
    },
    {
      id: "process-2",
      stepLabel: "المرحلة - 02",
      tabTitle: "قطع مخصص وعلامة خاصة",
      heading: "مقاسات طحن وتعبئة مصممة لخطوط إنتاجك",
      description:
        "تقطيع وفرك وغربلة وطحن دقيق وفق احتياجات خط الإنتاج — من قطع أكياس الشاي TBC إلى مساحيق التوابل الناعمة.",
      bullets: [
        "مقاسات مخصصة (كامل، مجروش، TBC، مفروك، أو مطحون)",
        "أكياس كرافت متعددة الطبقات أو كراتين مبطنة بعلامتك التجارية",
      ],
    },
  ],
  de: [
    {
      id: "process-1",
      stepLabel: "Prozess - 01",
      tabTitle: "Direkter Container-Export",
      heading: "FCL- & Luftfracht direkt ab Werk",
      description:
        "Ideal für Gewürzmühlen und Teeabpacker mit Bedarf an 20ft/40ft-Containern oder palettierten Sammelladungen inkl. aller Exportpapiere.",
      bullets: [
        "Vorab-Chargenmuster & ISO-17025-Labor-COA",
        "Begasungsfreie Dampfreinigung, Phytosanitär- & EUR.1-Dokumente",
      ],
    },
    {
      id: "process-2",
      stepLabel: "Prozess - 02",
      tabTitle: "Individueller Schnitt & Private Label",
      heading: "Maßgeschneiderte Sieb- & Verpackungsspezifikationen",
      description:
        "Präzises Schneiden, Rebeln, Sieben und Mahlen für Ihre Produktionslinie — vom Teebeutelschnitt (TBC) bis zum feinen Gewürzpulver.",
      bullets: [
        "Individuelle Körnung (ganz, geschnitten, TBC, gerebelt oder gemahlen)",
        "Mehrlagige Kraftsäcke, Kartons oder Private-Label-Gebinde",
      ],
    },
  ],
  fr: [
    {
      id: "process-1",
      stepLabel: "Processus - 01",
      tabTitle: "Export Direct Conteneur",
      heading: "Fret FCL & Aérien Direct Usine",
      description:
        "Idéal pour moulins d'épices, maisons de thé et distributeurs commandant des conteneurs 20'/40' complets avec liasse documentaire.",
      bullets: [
        "Échantillons pré-expédition & validation COA laboratoire ISO 17025",
        "Nettoyage vapeur sans fumigation, certificat phytosanitaire & EUR.1",
      ],
    },
    {
      id: "process-2",
      stepLabel: "Processus - 02",
      tabTitle: "Coupe Sur Mesure & Marque Privée",
      heading: "Granulométrie & Conditionnement Dédiés",
      description:
        "Coupe, frottage, tamisage et mouture calibrés pour vos lignes de production — du sachet infusette (TBC) aux poudres fines.",
      bullets: [
        "Granulométrie sur mesure (entier, concassé, TBC, frotté ou moulu)",
        "Sacs kraft multicouches, cartons doublés ou marque privée",
      ],
    },
  ],
  es: [
    {
      id: "process-1",
      stepLabel: "Proceso - 01",
      tabTitle: "Exportación Directa en Contenedor",
      heading: "FCL y Carga Aérea Directa de Planta",
      description:
        "Ideal para molinos de especias, envasadores de té y distribuidores con contenedores completos 20'/40' y documentación integral.",
      bullets: [
        "Muestras previas al embarque y aprobación COA ISO 17025",
        "Limpieza a vapor sin fumigantes, fitosanitario y EUR.1",
      ],
    },
    {
      id: "process-2",
      stepLabel: "Proceso - 02",
      tabTitle: "Corte a Medida y Marca Privada",
      heading: "Malla de Corte y Empaque Personalizados",
      description:
        "Corte, frotado, tamizado y molienda calibrados para su línea de producción — desde corte TBC para té hasta especias molidas.",
      bullets: [
        "Tamaños personalizados (entero, triturado, TBC, frotado o molido)",
        "Sacos kraft multicapa, cajas o empaques de marca privada",
      ],
    },
  ],
};

export const QUALITY_SPECIALISTS: SpecialistCard[] = [
  {
    name: "Chamomile & Florals Division",
    role: "Fayoum Harvest & Sifting Line",
    specialtyImage: "/images/products/calendula.png",
  },
  {
    name: "Seeds & Optical Sortex Unit",
    role: "99.5%+ Anise, Fennel & Cumin",
    specialtyImage: "/images/products/fennel.png",
  },
  {
    name: "Aromatic Leaves & Oils Lab",
    role: "Peppermint, Basil & Marjoram",
    specialtyImage: "/images/products/peppermint.png",
  },
];

const SPECIALIST_LOCALES: Record<Language, { name: string; role: string }[]> = {
  en: QUALITY_SPECIALISTS.map(({ name, role }) => ({ name, role })),
  ar: [
    { name: "قسم البابونج والزهور", role: "خط حصاد وغربلة الفيوم" },
    { name: "وحدة البذور والفرز الضوئي", role: "يانسون وشمر وكمون 99.5%+" },
    { name: "مختبر الأوراق العطرية والزيوت", role: "النعناع والريحان والبردقوش" },
  ],
  de: [
    { name: "Abteilung Kamille & Blüten", role: "Ernte- & Sieblinie Fayoum" },
    { name: "Saaten- & Sortex-Einheit", role: "99,5%+ Anis, Fenchel & Kümmel" },
    { name: "Labor für Blattkräuter & Öle", role: "Pfefferminze, Basilikum & Majoran" },
  ],
  fr: [
    { name: "Division Camomille & Fleurs", role: "Ligne Récolte & Tamisage Fayoum" },
    { name: "Unité Graines & Tri Optique", role: "99,5%+ Anis, Fenouil & Cumin" },
    { name: "Labo Feuilles & Huiles Essentielles", role: "Menthe, Basilic & Marjolaine" },
  ],
  es: [
    { name: "División Manzanilla y Flores", role: "Línea de Cosecha y Tamizado Fayoum" },
    { name: "Unidad Semillas y Sortex Óptico", role: "99,5%+ Anís, Hinojo y Comino" },
    { name: "Lab. Hojas Aromáticas y Aceites", role: "Menta, Albahaca y Mejorana" },
  ],
};

export const GALLERY_TWO_ITEMS = [
  {
    id: "g2-1",
    category: "Dried Flowers",
    title: "Golden Calendula Petals",
    image: "/images/products/calendula.png",
    href: "/products/calendula",
  },
  {
    id: "g2-2",
    category: "Herbs",
    title: "High-Menthol Peppermint",
    image: "/images/products/peppermint.png",
    href: "/products/peppermint",
  },
  {
    id: "g2-3",
    category: "Spices",
    title: "Whole Aromatic Cloves",
    image: "/images/products/clove.png",
    href: "/products/clove",
  },
  {
    id: "g2-4",
    category: "Seeds",
    title: "White Hulled Sesame",
    image: "/images/products/white_sesame.png",
    href: "/products/white_sesame",
  },
  {
    id: "g2-5",
    category: "Spices",
    title: "Dried Black Lemon (Loomi)",
    image: "/images/products/dried_black_lemon.png",
    href: "/products/dried_black_lemon",
  },
  {
    id: "g2-6",
    category: "Herbs",
    title: "Silver-Leaf Sage",
    image: "/images/products/sage.png",
    href: "/products/sage",
  },
];

const GALLERY_TWO_LOCALES: Record<Language, { category: string; title: string }[]> = {
  en: GALLERY_TWO_ITEMS.map(({ category, title }) => ({ category, title })),
  ar: [
    { category: "زهور مجففة", title: "بتلات الكالينديولا الذهبية" },
    { category: "أعشاب", title: "نعناع فلفلي عالي المنثول" },
    { category: "توابل", title: "قرنفل عطري كامل" },
    { category: "بذور", title: "سمسم أبيض مقشور" },
    { category: "توابل", title: "ليمون أسود مجفف (لومي)" },
    { category: "أعشاب", title: "أوراق المريمية الفضية" },
  ],
  de: [
    { category: "Trockenblumen", title: "Goldene Ringelblumenblätter" },
    { category: "Kräuter", title: "Mentholreiche Pfefferminze" },
    { category: "Gewürze", title: "Ganze aromatische Nelken" },
    { category: "Saaten", title: "Geschälter weißer Sesam" },
    { category: "Gewürze", title: "Getrocknete schwarze Limette" },
    { category: "Kräuter", title: "Silberblättriger Salbei" },
  ],
  fr: [
    { category: "Fleurs Séchées", title: "Pétales de Calendula Dorés" },
    { category: "Herbes", title: "Menthe Poivrée Riche en Menthol" },
    { category: "Épices", title: "Clous de Girofle Entiers" },
    { category: "Graines", title: "Sésame Blanc Décortiqué" },
    { category: "Épices", title: "Citron Noir Séché (Loomi)" },
    { category: "Herbes", title: "Sauge aux Feuilles Argentées" },
  ],
  es: [
    { category: "Flores Secas", title: "Pétalos de Caléndula Dorados" },
    { category: "Hierbas", title: "Menta Piperita Alto Mentol" },
    { category: "Especias", title: "Clavos Aromáticos Enteros" },
    { category: "Semillas", title: "Sésamo Blanco Descortezado" },
    { category: "Especias", title: "Limón Negro Seco (Loomi)" },
    { category: "Hierbas", title: "Salvia de Hoja Plateada" },
  ],
};

export function getLocalizedProcessTabs(lang: Language): ProcessTab[] {
  return PROCESS_LOCALES[lang] ?? ORDER_PROCESS_TABS;
}

export function getLocalizedSpecialists(lang: Language): SpecialistCard[] {
  const labels = SPECIALIST_LOCALES[lang] ?? SPECIALIST_LOCALES.en;
  return QUALITY_SPECIALISTS.map((item, idx) => ({
    ...item,
    name: labels[idx]?.name ?? item.name,
    role: labels[idx]?.role ?? item.role,
  }));
}

export function getLocalizedGalleryTwoItems(lang: Language) {
  const labels = GALLERY_TWO_LOCALES[lang] ?? GALLERY_TWO_LOCALES.en;
  return GALLERY_TWO_ITEMS.map((item, idx) => ({
    ...item,
    category: labels[idx]?.category ?? item.category,
    title: labels[idx]?.title ?? item.title,
  }));
}
