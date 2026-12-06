export type Language = "en" | "ar" | "de" | "fr" | "es";

export interface LanguageOption {
  code: Language;
  label: string;
  short: string;
  flag: string;
}

export const LANGUAGES_LIST: LanguageOption[] = [
  { code: "en", label: "English", short: "EN", flag: "🇬🇧" },
  { code: "ar", label: "العربية", short: "عربي", flag: "🇪🇬" },
  { code: "de", label: "Deutsch", short: "DE", flag: "🇩🇪" },
  { code: "fr", label: "Français", short: "FR", flag: "🇫🇷" },
  { code: "es", label: "Español", short: "ES", flag: "🇪🇸" },
];

export type BreadcrumbKey =
  | "about"
  | "products"
  | "services"
  | "certificates"
  | "blog"
  | "contact"
  | "team"
  | "export"
  | "catalog";

export interface TranslationDictionary {
  brandName: string;
  brandTagline: string;
  announcement: string;
  haveQuestions: string;
  callAnytime: string;
  writeEmail: string;
  openingHours: string;
  hoursValue: string;
  getQuote: string;
  languageLabel: string;
  nav: {
    home: string;
    company: string;
    about: string;
    team: string;
    export: string;
    exportShort: string;
    certificates: string;
    certificatesShort: string;
    contact: string;
    products: string;
    allProducts: string;
    catalog: string;
    herbs: string;
    spices: string;
    seeds: string;
    driedFlowers: string;
    botanicals: string;
    services: string;
    blog: string;
  };
  controls: {
    switchLanguage: string;
    lightMode: string;
    darkMode: string;
  };
  breadcrumbs: Record<
    BreadcrumbKey,
    { title: string; subtitle: string; current: string }
  >;
  home1: {
    slides: {
      subtitle: string;
      titleBold: string;
      titleLight: string;
      description: string;
      ctaLabel: string;
    }[];
    requestSamples: string;
    aboutHeadingLine1: string;
    aboutHeadingLine2: string;
    aboutBody: string;
    aboutPoints: string[];
    card1Title: string;
    card1Desc: string;
    card2Title: string;
    card2Desc: string;
    whatWeDo: string;
    whatWeDoTitle: string;
    whatWeDoDesc: string;
    exploreCategories: string;
    productsCountSuffix: string;
    darkStripTitle: string;
    whySubTitle: string;
    whyTitle: string;
    tonsLabel: string;
    certEyebrow: string;
    certHeading: string;
    viewAllCerts: string;
    gallerySub: string;
    galleryTitle: string;
    achievementsSub: string;
    achievementsTitle: string;
    contactSub: string;
    contactTitle: string;
    contactInfoHeading: string;
    contactInfoHighlight: string;
    contactInfoDesc: string;
    hotline: string;
    ourLocation: string;
    officialEmail: string;
  };
  home2: {
    slides: {
      titleLight: string;
      titleBold: string;
      description: string;
      ctaLabel: string;
    }[];
    servicesSub: string;
    servicesTitle: string;
    servicesDesc: string;
    aboutTitle: string;
    aboutDesc: string;
    aboutBullets: string[];
    discoverMore: string;
    stat1Label: string;
    stat2Label: string;
    productsSub: string;
    productsTitle: string;
    productsDesc: string;
    browseAll51: string;
    orderSub: string;
    orderTitle: string;
    quickSupport: string;
    divisionsSub: string;
    divisionsTitle: string;
    divisionsDesc: string;
    verifiedSafety: string;
    officialCerts: string;
    inspectCerts: string;
    gallerySub: string;
    galleryTitle: string;
  };
  catalogUI: {
    itemsSuffix: string;
    allCountLabel: string;
    searchPlaceholder: string;
    noResults: string;
    resetFilters: string;
    specsLabel: string;
    backToCatalog: string;
    originLabel: string;
    harvestLabel: string;
    packagingLabel: string;
    formsLabel: string;
    requestSpecHeading: string;
    defaultQuotePrefix: string;
    browseProductsBtn: string;
    requestPdfBtn: string;
    matrixEyebrow: string;
    matrixTitle: string;
    featuredTab: string;
    colProduct: string;
    colOrigin: string;
    colSeason: string;
    colForms: string;
    colPackaging: string;
  };
  certificatesUI: {
    inspectBtn: string;
    closeLabel: string;
  };
  blogUI: {
    commentsLabel: string;
  };
  exportUI: {
    section01: string;
    anatomyTitle: string;
    traceBullets: string[];
    chainBadge: string;
    chainTitle: string;
    stepPrefix: string;
    logisticsBadge: string;
    logisticsTitle: string;
    herbsLoadLabel: string;
    seedsLoadLabel: string;
    packagingOptionsLabel: string;
    requestProformaBtn: string;
  };
  servicesUI: {
    ctaButton: string;
    items: { title: string; description: string }[];
  };
  footer: {
    aboutText: string;
    emailPlaceholder: string;
    go: string;
    subscribed: string;
    explore: string;
    recentInsights: string;
    contactInfo: string;
    facility: string;
    email: string;
    phone: string;
    rights: string;
    qualityPolicy: string;
    exportCatalog: string;
    support: string;
  };
  form: {
    namePlaceholder: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    commentsPlaceholder: string;
    submit: string;
    success: string;
    nameError: string;
    emailError: string;
    commentsError: string;
  };
}
