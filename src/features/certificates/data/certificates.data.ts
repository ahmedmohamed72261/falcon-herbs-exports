import type { Language } from "@/lib/i18n";
import type { Certificate } from "../types/certificate.types";

export const CERTIFICATES: Certificate[] = [
  {
    id: "brcgs",
    name: "BRCGS Food Safety (Issue 9)",
    shortName: "BRCGS",
    scope: "Global Standard for Food Safety — Herbs, Spices & Botanical Processing",
    badgeSvg: "/images/certificates/brcgs.svg",
    certificateImage: "/images/certificates/brcgs.jpg",
  },
  {
    id: "fssc-22000",
    name: "FSSC 22000 Food Safety System",
    shortName: "FSSC 22000",
    scope: "GFSI-benchmarked certification covering cleaning, drying, milling, and packing",
    badgeSvg: "/images/certificates/fssc-22000.svg",
    certificateImage: "/images/certificates/fssc.jpg",
  },
  {
    id: "iso-22000",
    name: "ISO 22000:2018",
    shortName: "ISO 22000",
    scope: "Food Safety Management System across full supply chain traceability",
    badgeSvg: "/images/certificates/iso-22000.svg",
    certificateImage: "/images/certificates/iso-22000.jpg",
  },
  {
    id: "iso-9001",
    name: "ISO 9001:2015",
    shortName: "ISO 9001",
    scope: "Quality Management System for export grading and customer specification control",
    badgeSvg: "/images/certificates/iso-9001.svg",
    certificateImage: "/images/certificates/iso-9001.jpg",
  },
  {
    id: "ifs-food",
    name: "IFS Food Standard",
    shortName: "IFS Food",
    scope: "European retail compliance for dried culinary herbs, seeds, and botanicals",
    badgeSvg: "/images/certificates/ifs-food.svg",
    certificateImage: "/images/certificates/ifs-food.jpg",
  },
  {
    id: "haccp",
    name: "HACCP Certified",
    shortName: "HACCP",
    scope: "Hazard Analysis and Critical Control Points for microbiological & physical safety",
    badgeSvg: "/images/certificates/haccp.svg",
    certificateImage: "/images/certificates/haccp.jpg",
  },
  {
    id: "fda",
    name: "US FDA Registered Facility",
    shortName: "FDA",
    scope: "Registered food facility compliant for United States botanical & spice imports",
    badgeSvg: "/images/certificates/fda.svg",
    certificateImage: "/images/certificates/fda.jpg",
  },
  {
    id: "organic-nop",
    name: "USDA Organic (NOP)",
    shortName: "Organic NOP",
    scope: "Certified organic cultivation, segregation, and processing for North America",
    badgeSvg: "/images/certificates/organic-nop.svg",
    certificateImage: "/images/certificates/organic-nop.jpg",
  },
  {
    id: "organic-usaid",
    name: "EU & Organic Export Certified",
    shortName: "Organic EU",
    scope: "Pesticide-free organic herb and seed lots verified by accredited laboratories",
    badgeSvg: "/images/certificates/organic-usaid.svg",
    certificateImage: "/images/certificates/organic-usaid.jpg",
  },
  {
    id: "halal",
    name: "Halal Certified",
    shortName: "Halal",
    scope: "100% pure botanical products certified compliant for global Halal markets",
    badgeSvg: "/images/certificates/halal.svg",
    certificateImage: "/images/certificates/halal.jpg",
  },
  {
    id: "kosher",
    name: "Kosher Certified",
    shortName: "Kosher",
    scope: "Strict botanical purity and allergen-free cleaning certified for Kosher markets",
    badgeSvg: "/images/certificates/kosher.svg",
    certificateImage: "/images/certificates/kosher.jpg",
  },
];

const SCOPE_TRANSLATIONS: Record<string, Partial<Record<Language, string>>> = {
  brcgs: {
    ar: "المعيار العالمي لسلامة الغذاء — معالجة الأعشاب والتوابل والنباتات الطبية",
    de: "Globaler Standard für Lebensmittelsicherheit — Kräuter-, Gewürz- & Botanikverarbeitung",
    fr: "Norme mondiale de sécurité alimentaire — Traitement des herbes, épices et plantes",
    es: "Estándar global de seguridad alimentaria — Procesamiento de hierbas, especias y botánicos",
  },
  "fssc-22000": {
    ar: "شهادة معترف بها من GFSI تغطي التنظيف والتجفيف والطحن والتعبئة",
    de: "GFSI-anerkannte Zertifizierung für Reinigung, Trocknung, Vermahlung und Verpackung",
    fr: "Certification reconnue GFSI couvrant nettoyage, séchage, mouture et conditionnement",
    es: "Certificación GFSI que cubre limpieza, secado, molienda y empaque",
  },
  "iso-22000": {
    ar: "نظام إدارة سلامة الغذاء عبر سلسلة التوريد والتتبع الكامل",
    de: "Lebensmittelsicherheits-Managementsystem mit voller Lieferketten-Rückverfolgbarkeit",
    fr: "Système de management de la sécurité des denrées alimentaires avec traçabilité complète",
    es: "Sistema de gestión de seguridad alimentaria con trazabilidad total",
  },
  "iso-9001": {
    ar: "نظام إدارة الجودة للتصنيف التصديري ومطابقة مواصفات العملاء",
    de: "Qualitätsmanagementsystem für Exportklassifizierung und Kundenspezifikationen",
    fr: "Système de management de la qualité pour le calibrage export et cahiers des charges",
    es: "Sistema de gestión de calidad para clasificación de exportación y especificaciones",
  },
  "ifs-food": {
    ar: "الامتثال لمتاجر التجزئة الأوروبية للأعشاب والبذور المجففة",
    de: "Europäische Einzelhandelskonformität für getrocknete Kräuter, Saaten und Botanicals",
    fr: "Conformité retail européenne pour herbes culinaires, graines et plantes séchées",
    es: "Cumplimiento minorista europeo para hierbas culinarias, semillas y botánicos secos",
  },
  haccp: {
    ar: "تحليل المخاطر ونقاط التحكم الحرجة للسلامة الميكروبيولوجية والفيزيائية",
    de: "Gefahrenanalyse und kritische Kontrollpunkte für mikrobiologische & physische Sicherheit",
    fr: "Analyse des dangers et maîtrise des points critiques pour la sécurité alimentaire",
    es: "Análisis de peligros y puntos críticos de control para seguridad microbiológica",
  },
  fda: {
    ar: "منشأة غذائية مسجلة ومعتمدة للتصدير إلى الولايات المتحدة الأمريكية",
    de: "Registrierte Produktionsstätte für US-amerikanische Kräuter- und Gewürzimporte",
    fr: "Établissement enregistré conforme aux importations alimentaires aux États-Unis",
    es: "Instalación alimentaria registrada y conforme para importaciones a Estados Unidos",
  },
  "organic-nop": {
    ar: "زراعة عضوية معتمدة وفصل ومعالجة مخصصة لأسواق أمريكا الشمالية",
    de: "Zertifizierter Bio-Anbau, Trennung und Verarbeitung für Nordamerika",
    fr: "Culture biologique certifiée, séparation et traitement pour l'Amérique du Nord",
    es: "Cultivo orgánico certificado, segregación y procesamiento para Norteamérica",
  },
  "organic-usaid": {
    ar: "أعشاب وبذور عضوية خالية من المبيدات ومعتمدة من مختبرات دولية",
    de: "Pestizidfreie Bio-Kräuter- und Saatgutchargen geprüft durch akkreditierte Labore",
    fr: "Lots d'herbes et graines bio sans pesticides vérifiés par laboratoires accrédités",
    es: "Lotes orgánicos libres de pesticidas verificados por laboratorios acreditados",
  },
  halal: {
    ar: "منتجات نباتية نقية 100% معتمدة ومتوافقة مع أسواق الحلال العالمية",
    de: "100% reine pflanzliche Produkte zertifiziert für globale Halal-Märkte",
    fr: "Produits botaniques 100% purs certifiés conformes aux marchés Halal",
    es: "Productos botánicos 100% puros certificados conformes para mercados Halal",
  },
  kosher: {
    ar: "نقاء نباتي صارم وتنظيف خالٍ من مسببات الحساسية معتمد للكوشر",
    de: "Strenge botanische Reinheit und allergenfreie Reinigung zertifiziert für Koscher-Märkte",
    fr: "Pureté botanique stricte et nettoyage sans allergènes certifiés Casher",
    es: "Pureza botánica estricta y limpieza libre de alérgenos certificada Kosher",
  },
};

export function getLocalizedCertificates(lang: Language): Certificate[] {
  return CERTIFICATES.map((cert) => ({
    ...cert,
    scope: SCOPE_TRANSLATIONS[cert.id]?.[lang] ?? cert.scope,
  }));
}
