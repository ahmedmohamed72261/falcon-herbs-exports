import type { Language } from "@/lib/i18n";
import type { BlogPost } from "../types/blog.types";

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "aswan-hibiscus-crimson-harvest",
    title:
      "Aswan Crimson Hibiscus: Harvest Timing & Natural Sun-Curing for Deep Ruby Infusion",
    excerpt:
      "How Upper Egypt's winter sunshine and careful hand-harvesting produce hibiscus calyces with vibrant anthocyanins and balanced tartness.",
    day: "22",
    monthYear: "May, 26",
    author: "Agronomy Desk",
    commentsCount: 19,
    category: "Dried Flowers",
    image: "/images/products/hibiscus.png",
    featured: true,
  },
  {
    slug: "golden-fenugreek-and-sesame-traceability",
    title: "Batch Traceability for Golden Sesame & Organic Fenugreek Lots",
    excerpt:
      "Following every bag from Nile farm plots through optical color sorting and USDA Organic NOP certification.",
    day: "14",
    monthYear: "Apr, 26",
    author: "QA Compliance",
    commentsCount: 14,
    category: "Seeds",
    image: "/images/products/fenugreek.png",
  },
  {
    slug: "mediterranean-rosemary-antioxidant-care",
    title: "Low-Temperature Dehydration for Aromatic Rosemary & Sage",
    excerpt:
      "Locking in natural carnosic acid and vibrant pine needles without artificial preservatives.",
    day: "03",
    monthYear: "Mar, 26",
    author: "Processing Team",
    commentsCount: 11,
    category: "Herbs",
    image: "/images/products/rosemary.png",
  },
];

const BLOG_TRANSLATIONS: Record<
  string,
  Partial<Record<Language, { title: string; excerpt: string; category: string }>>
> = {
  "aswan-hibiscus-crimson-harvest": {
    ar: {
      title: "الكركديه الأسواني القرمزي: توقيت الحصاد والتجفيف الشمسي لمشروب ياقوتي غني",
      excerpt: "كيف تنتج شمس صعيد مصر الشتوية والحصاد اليدوي كؤوس كركديه غنية بالأنثوسيانين.",
      category: "الزهور المجففة",
    },
    de: {
      title: "Assuan-Hibiskus: Erntezeitpunkt & Sonnentrocknung für tiefroten Aufguss",
      excerpt: "Wie Wintersonne in Oberägypten und Handlese farbstarke Hibiskuskelche hervorbringen.",
      category: "Trockenblumen",
    },
    fr: {
      title: "Hibiscus Pourpre d'Assouan : Récolte & Séchage Solaire pour Infusion Rubis",
      excerpt: "Comment le soleil hivernal de Haute-Égypte et la cueillette manuelle produisent un hibiscus riche.",
      category: "Fleurs Séchées",
    },
    es: {
      title: "Hibisco Carmesí de Asuán: Cosecha y Curado Solar para Infusión Rubí",
      excerpt: "Cómo el sol invernal del Alto Egipto y la recolección manual producen cálices vibrantes.",
      category: "Flores Secas",
    },
  },
  "golden-fenugreek-and-sesame-traceability": {
    ar: {
      title: "تتبع الدفعات للسمسم الذهبي والحلبة العضوية من المزرعة للتصدير",
      excerpt: "متابعة كل كيس من أراضي النيل مروراً بالفرز الضوئي وشهادة USDA Organic NOP.",
      category: "البذور",
    },
    de: {
      title: "Chargen-Rückverfolgbarkeit für Goldsesam & Bio-Bockshornklee",
      excerpt: "Jeder Sack vom Nilfeld über die optische Sortierung bis zur USDA-Organic-Zertifizierung.",
      category: "Saaten",
    },
    fr: {
      title: "Traçabilité des Lots de Sésame Doré & Fenugrec Biologique",
      excerpt: "Suivi de chaque sac depuis les parcelles du Nil jusqu'au tri optique et certification USDA Organic.",
      category: "Graines",
    },
    es: {
      title: "Trazabilidad por Lote en Sésamo Dorado y Fenogreco Orgánico",
      excerpt: "Siguiendo cada saco desde las parcelas del Nilo hasta la selección óptica y USDA Organic.",
      category: "Semillas",
    },
  },
  "mediterranean-rosemary-antioxidant-care": {
    ar: {
      title: "التجفيف بدرجات حرارة منخفضة لإكليل الجبل والمريمية العطرية",
      excerpt: "الحفاظ على مضادات الأكسدة الطبيعية والإبر الخضراء الزاهية دون أي مواد حافظة.",
      category: "الأعشاب",
    },
    de: {
      title: "Schonende Niedrigtemperatur-Trocknung für Rosmarin & Salbei",
      excerpt: "Erhalt natürlicher Carnosolsäure und leuchtender Nadeln ohne Konservierungsstoffe.",
      category: "Kräuter",
    },
    fr: {
      title: "Déshydratation Basse Température pour Romarin & Sauge Aromatiques",
      excerpt: "Préserver l'acide carnosique naturel et la couleur verte sans conservateurs.",
      category: "Herbes",
    },
    es: {
      title: "Deshidratación a Baja Temperatura para Romero y Salvia Aromáticos",
      excerpt: "Conservando ácido carnósico natural y color vibrante sin conservantes artificiales.",
      category: "Hierbas",
    },
  },
};

export function getLocalizedBlogPosts(lang: Language): BlogPost[] {
  return BLOG_POSTS.map((post) => {
    const tr = BLOG_TRANSLATIONS[post.slug]?.[lang];
    return tr
      ? {
          ...post,
          title: tr.title,
          excerpt: tr.excerpt,
          category: tr.category,
        }
      : post;
  });
}
