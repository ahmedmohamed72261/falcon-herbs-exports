import type { Language } from "@/lib/i18n";
import type { TeamMember } from "../types/team.types";

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "tm-1",
    name: "Eng. Tarek El-Masry",
    position: "Chief Executive & Export Director",
    bio: "25+ years leading Egyptian organic herb cultivation contracts and European & North American B2B spice partnerships.",
    specialtyImage: "/images/ai/about-main.jpg",
    email: "info@falconherbseg.com",
    region: "10th of Ramadan HQ",
  },
  {
    id: "tm-2",
    name: "Dr. Salma Abdelrahman",
    position: "Head of Quality Assurance & Food Safety",
    bio: "Leads BRCGS, FSSC 22000, ISO 22000, and IFS Food audits, steam sterilization validation, and ISO 17025 lab release.",
    specialtyImage: "/images/ai/about-inset.jpg",
    email: "info@falconherbseg.com",
    region: "QA Laboratory",
  },
  {
    id: "tm-3",
    name: "Eng. Omar El-Shazly",
    position: "Agronomy & Organic Farm Operations",
    bio: "Oversees 1,400+ feddans of USDA NOP and EU Organic chamomile, peppermint, basil, and fennel plots across Fayoum & Minya.",
    specialtyImage: "/images/products/chamomile.png",
    email: "info@falconherbseg.com",
    region: "Fayoum & Nile Delta",
  },
  {
    id: "tm-4",
    name: "Nourhan Hassan",
    position: "Optical Sortex & Milling Production Lead",
    bio: "Manages multi-stage destoning, gravity separation, TBC tea-bag cutting, and color sorting lines to 99.5%+ seed purity.",
    specialtyImage: "/images/products/anise.png",
    email: "info@falconherbseg.com",
    region: "Processing Plant",
  },
  {
    id: "tm-5",
    name: "Karim Mansour",
    position: "Global Export & Cold-Chain Logistics",
    bio: "Coordinates FCL/LCL ocean shipments, air freight samples, phytosanitary certificates, and customs clearance across 45+ ports.",
    specialtyImage: "/images/products/hibiscus.png",
    email: "info@falconherbseg.com",
    region: "Alexandria & Damietta Ports",
  },
  {
    id: "tm-6",
    name: "Yasmine Farouk",
    position: "Botanical Sourcing & Client Specifications",
    bio: "Works directly with tea blenders, spice grinders, and nutraceutical formulators on bespoke mesh sizing and private packaging.",
    specialtyImage: "/images/products/calendula.png",
    email: "info@falconherbseg.com",
    region: "Export Desk",
  },
];

const TEAM_TRANSLATIONS: Record<
  string,
  Partial<Record<Language, { position: string; bio: string; region: string }>>
> = {
  "tm-1": {
    ar: {
      position: "الرئيس التنفيذي ومدير التصدير",
      bio: "أكثر من 25 عاماً في قيادة عقود الزراعة العضوية والشراكات التصديرية للأعشاب والتوابل في أوروبا وأمريكا الشمالية.",
      region: "المقر الرئيسي – العاشر من رمضان",
    },
    de: {
      position: "Geschäftsführer & Exportdirektor",
      bio: "Über 25 Jahre Erfahrung in ägyptischem Bio-Anbau und B2B-Gewürzpartnerschaften in Europa und Nordamerika.",
      region: "Zentrale 10th of Ramadan",
    },
    fr: {
      position: "Directeur Général & Export",
      bio: "Plus de 25 ans d'expérience dans la culture biologique égyptienne et les partenariats B2B en Europe et Amérique du Nord.",
      region: "Siège 10th of Ramadan",
    },
    es: {
      position: "Director Ejecutivo y de Exportación",
      bio: "Más de 25 años liderando contratos de cultivo orgánico en Egipto y alianzas B2B en Europa y Norteamérica.",
      region: "Sede 10th of Ramadan",
    },
  },
  "tm-2": {
    ar: {
      position: "رئيسة قطاع ضمان الجودة وسلامة الغذاء",
      bio: "تقود تدقيقات BRCGS و FSSC 22000 و ISO 22000 و IFS Food واعتماد التعقيم بالبخار وتحاليل ISO 17025.",
      region: "مختبر الجودة",
    },
    de: {
      position: "Leiterin Qualitätssicherung & Lebensmittelsicherheit",
      bio: "Leitet BRCGS-, FSSC 22000-, ISO 22000- und IFS-Food-Audits, Dampfsterilisation und ISO-17025-Freigaben.",
      region: "QA-Labor",
    },
    fr: {
      position: "Responsable Assurance Qualité & Sécurité Alimentaire",
      bio: "Dirige les audits BRCGS, FSSC 22000, ISO 22000, IFS Food, la stérilisation vapeur et les analyses ISO 17025.",
      region: "Laboratoire QA",
    },
    es: {
      position: "Directora de Calidad y Seguridad Alimentaria",
      bio: "Lidera auditorías BRCGS, FSSC 22000, ISO 22000 e IFS Food, esterilización a vapor y liberación ISO 17025.",
      region: "Laboratorio QA",
    },
  },
  "tm-3": {
    ar: {
      position: "مدير الهندسة الزراعية والمزارع العضوية",
      bio: "يشرف على أكثر من 1400 فدان من البابونج والنعناع والريحان والشمر العضوي في الفيوم والمنيا.",
      region: "الفيوم ودلتا النيل",
    },
    de: {
      position: "Leiter Agronomie & Bio-Farmbetrieb",
      bio: "Betreut über 1.400 Feddan Bio-Kamille, Pfefferminze, Basilikum und Fenchel in Fayoum & Minya.",
      region: "Fayoum & Nildelta",
    },
    fr: {
      position: "Directeur Agronomie & Fermes Biologiques",
      bio: "Supervise plus de 1 400 feddans de camomille, menthe, basilic et fenouil bio au Fayoum et à Minya.",
      region: "Fayoum & Delta du Nil",
    },
    es: {
      position: "Director de Agronomía y Granjas Orgánicas",
      bio: "Supervisa más de 1.400 feddans de manzanilla, menta, albahaca e hinojo orgánicos en Fayoum y Minya.",
      region: "Fayoum y Delta del Nilo",
    },
  },
  "tm-4": {
    ar: {
      position: "رئيسة خطوط الفرز الضوئي والطحن",
      bio: "تدير مراحل إزالة الأحجار وغربلة الجاذبية وتقطيع أكياس الشاي TBC والفرز اللوني حتى نقاء 99.5%.",
      region: "مصنع المعالجة",
    },
    de: {
      position: "Leitung Optische Sortierung & Vermahlung",
      bio: "Steuert Entsteinung, Schwerkrafttrennung, TBC-Teebeutelschnitt und Sortex-Linien bis 99,5 % Reinheit.",
      region: "Verarbeitungswerk",
    },
    fr: {
      position: "Responsable Tri Optique & Mouture",
      bio: "Gère l'épierrage, le tri densimétrique, la coupe TBC et le tri optique couleur jusqu'à 99,5% de pureté.",
      region: "Usine de Traitement",
    },
    es: {
      position: "Líder de Sortex Óptico y Molienda",
      bio: "Gestiona despedregado, mesas densimétricas, corte TBC para té y clasificación óptica al 99,5% de pureza.",
      region: "Planta de Procesamiento",
    },
  },
  "tm-5": {
    ar: {
      position: "مدير التصدير واللوجستيات الدولية",
      bio: "ينسق شحنات الحاويات FCL/LCL وعينات الشحن الجوي والشهادات الصحية النباتية عبر أكثر من 45 ميناء.",
      region: "موانئ الإسكندرية ودمياط",
    },
    de: {
      position: "Leiter Globaler Export & Logistik",
      bio: "Koordiniert FCL/LCL-Seefracht, Luftfrachtmuster, Pflanzengesundheitszeugnisse und Zollabfertigung.",
      region: "Häfen Alexandria & Damietta",
    },
    fr: {
      position: "Responsable Export & Logistique Internationale",
      bio: "Coordonne les expéditions maritimes FCL/LCL, échantillons aériens, certificats phytosanitaires et douanes.",
      region: "Ports d'Alexandrie & Damiette",
    },
    es: {
      position: "Gerente de Exportación y Logística Global",
      bio: "Coordina envíos marítimos FCL/LCL, muestras aéreas, certificados fitosanitarios y aduanas en 45+ puertos.",
      region: "Puertos Alejandría y Damieta",
    },
  },
  "tm-6": {
    ar: {
      position: "أخصائية التوريد النباتي ومواصفات العملاء",
      bio: "تتعاون مباشرة مع مصانع الشاي ومطاحن التوابل لتجهيز مقاسات القطع والتعبئة الخاصة.",
      region: "مكتب التصدير",
    },
    de: {
      position: "Spezialistin Botanische Beschaffung & Kundenspezifikationen",
      bio: "Arbeitet eng mit Teemischern und Gewürzmühlen für maßgeschneiderte Schnittgrößen und Verpackungen.",
      region: "Export-Desk",
    },
    fr: {
      position: "Spécialiste Sourcing & Cahiers des Charges",
      bio: "Collabore avec les maisons de thé et moulins d'épices pour coupes sur mesure et emballages privés.",
      region: "Bureau Export",
    },
    es: {
      position: "Especialista en Abastecimiento y Especificaciones",
      bio: "Trabaja directamente con mezcladores de té y molinos de especias en cortes y empaques personalizados.",
      region: "Mesa de Exportación",
    },
  },
};

export function getLocalizedTeamMembers(lang: Language): TeamMember[] {
  return TEAM_MEMBERS.map((member) => {
    const tr = TEAM_TRANSLATIONS[member.id]?.[lang];
    return tr ? { ...member, ...tr } : member;
  });
}
