"use client";

import Link from "next/link";
import Image from "next/image";
import { Leaf, ShieldCheck, Globe2, ArrowRight } from "lucide-react";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";
import type { Language } from "@/lib/i18n";

const OVERLAP_COPY: Record<
  Language,
  {
    cards: { title: string; desc: string }[];
    moreLabel: string;
    aboutTag: string;
    aboutHeading: string;
    aboutBody: string;
    sealText: string;
  }
> = {
  en: {
    cards: [
      {
        title: "Organic Herbs & Flowers",
        desc: "Sun-cured Egyptian chamomile, basil, peppermint, and whole hibiscus harvested cleanly across Nile Delta & Fayoum.",
      },
      {
        title: "Sortex & Steam Processing",
        desc: "Laser optical color sorting, gravity separation, and natural steam microbial reduction for EU/US markets.",
      },
      {
        title: "Global Container Logistics",
        desc: "Complete phytosanitary, EUR.1, and batch COA lab paperwork dispatched to 45+ ports worldwide.",
      },
    ],
    moreLabel: "Learn More",
    aboutTag: "About Falcon Herbs",
    aboutHeading: "Direct Nile Valley Growers Delivering Pure Value",
    aboutBody:
      "Since 1998, our vertically integrated supply chain links contract organic farming with high-precision sorting, preserving vivid aroma and full batch traceability.",
    sealText: "Since 1998 · 25K+ MT",
  },
  ar: {
    cards: [
      {
        title: "أعشاب وأزهار عضوية",
        desc: "بابونج مصري، ريحان، نعناع فلفلي وكركديه مجفف شمسياً من مزارع الفيوم ودلتا النيل.",
      },
      {
        title: "فرز Sortex وتعقيم بالبخار",
        desc: "فرز ضوئي بالليزر وتنقية بالجاذبية وتعقيم طبيعي بالبخار مطابق لمتطلبات أوروبا وأمريكا.",
      },
      {
        title: "لوجستيات شحن عالمية",
        desc: "شهادات صحة نباتية، شهادة EUR.1 وتقارير تحليل COA تصل لأكثر من 45 ميناءً حول العالم.",
      },
    ],
    moreLabel: "المزيد",
    aboutTag: "عن فالكون هيربس",
    aboutHeading: "مزارع النيل المباشرة لتقديم أعلى قيمة تصديرية",
    aboutBody:
      "منذ عام 1998 نربط الزراعة العضوية التعاقدية بأحدث خطوط الفرز والتجهيز للحفاظ على الزيوت العطرية والتتبع الكامل.",
    sealText: "منذ 1998 · 25K+ طن",
  },
  de: {
    cards: [
      {
        title: "Bio-Kräuter & Blüten",
        desc: "Sonnengetrocknete Kamille, Basilikum, Pfefferminze und Hibiskus direkt aus Fayoum und dem Nildelta.",
      },
      {
        title: "Sortex- & Dampfveredelung",
        desc: "Laseroptische Sortierung, Steinauslese und natürliche Dampfentkeimung für EU/US-Standards.",
      },
      {
        title: "Globale Containerlogistik",
        desc: "Vollständige Pflanzengesundheits-, EUR.1- und Labor-COA-Dokumente für 45+ Häfen.",
      },
    ],
    moreLabel: "Mehr erfahren",
    aboutTag: "Über Uns",
    aboutHeading: "Direkte Erzeuger Aus Dem Niltal Seit 1998",
    aboutBody:
      "Unsere vertikal integrierte Lieferkette verbindet Bio-Anbau mit hochpräziser Aufbereitung und voller Chargenrückverfolgbarkeit.",
    sealText: "Seit 1998 · 25K+ MT",
  },
  fr: {
    cards: [
      {
        title: "Herbes & Fleurs Bio",
        desc: "Camomille, basilic, menthe poivrée et hibiscus séchés au soleil du Delta du Nil et du Fayoum.",
      },
      {
        title: "Tri Sortex & Stérilisation",
        desc: "Tri optique laser, séparation densimétrique et traitement vapeur naturel pour l'UE et les USA.",
      },
      {
        title: "Logistique FCL Mondiale",
        desc: "Certificats phytosanitaires, EUR.1 et COA laboratoire expédiés vers 45+ ports mondiaux.",
      },
    ],
    moreLabel: "En savoir plus",
    aboutTag: "À Propos",
    aboutHeading: "Producteurs Directs Du Nil Depuis 1998",
    aboutBody:
      "Notre filière intégrée relie l'agriculture biologique contractuelle au tri de précision avec une traçabilité intégrale.",
    sealText: "Depuis 1998 · 25K+ MT",
  },
  es: {
    cards: [
      {
        title: "Hierbas y Flores Orgánicas",
        desc: "Manzanilla, albahaca, menta e hibisco egipcios secados al sol del Nilo y Fayum.",
      },
      {
        title: "Selección Sortex y Vapor",
        desc: "Limpieza óptica láser, mesas densimétricas y reducción microbiana natural sin químicos.",
      },
      {
        title: "Logística FCL Global",
        desc: "Certificados fitosanitarios, EUR.1 y COA de laboratorio enviados a 45+ puertos.",
      },
    ],
    moreLabel: "Ver más",
    aboutTag: "Sobre Nosotros",
    aboutHeading: "Productores Directos Del Valle Del Nilo",
    aboutBody:
      "Desde 1998 unimos cultivo orgánico controlado con líneas de procesamiento óptico y trazabilidad por cada lote.",
    sealText: "Desde 1998 · 25K+ MT",
  },
};

const ICONS = [Leaf, ShieldCheck, Globe2];

export function OverlappingWaveServices() {
  const { language } = usePreferences();
  const ui = OVERLAP_COPY[language] ?? OVERLAP_COPY.en;

  return (
    <>
      {/* 3 Overlapping Glass Pods (index-4.html mt-negative band) */}
      <section className="relative z-20 -mt-20 pb-12 sm:-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {ui.cards.map((card, idx) => {
              const Icon = ICONS[idx];
              const isCenterDark = idx === 1;
              return (
                <div
                  key={card.title}
                  className={`rounded-[2rem] p-8 text-center transition duration-300 hover:-translate-y-2 ${
                    isCenterDark
                      ? "bg-[#1b2914] text-white shadow-2xl ring-1 ring-[#c89b3c]/40"
                      : "glass-teal"
                  }`}
                >
                  <div
                    className={`mx-auto grid h-16 w-16 place-items-center rounded-2xl ${
                      isCenterDark
                        ? "bg-[#c89b3c] text-[#12180e]"
                        : "bg-[#4c7c29]/15 text-[#4c7c29] dark:bg-[#c89b3c]/20 dark:text-[#e0b455]"
                    }`}
                  >
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3
                    className={`mt-5 text-xl font-extrabold ${
                      isCenterDark ? "text-white" : "text-ink"
                    }`}
                  >
                    {card.title}
                  </h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isCenterDark ? "text-white/80" : "text-body"
                    }`}
                  >
                    {card.desc}
                  </p>
                  <Link
                    href="/services"
                    className={`mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider ${
                      isCenterDark
                        ? "text-[#e0b455] hover:text-white"
                        : "text-[#4c7c29] dark:text-[#e0b455]"
                    }`}
                  >
                    <span>{ui.moreLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Style Three: Split Narrative + Seal + Wide Showcase (index-4.html) */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="border-s-4 border-[#c89b3c] ps-5">
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#4c7c29] dark:text-[#e0b455]">
                  {ui.aboutTag}
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-tight text-ink sm:text-4xl">
                  {ui.aboutHeading}
                </h2>
              </div>
              <p className="mt-5 text-[15px] leading-relaxed text-body">
                {ui.aboutBody}
              </p>
              <div className="glass-teal mt-8 inline-flex items-center gap-4 rounded-full px-6 py-3">
                <span className="h-3 w-3 rounded-full bg-[#c89b3c]" />
                <span className="font-display text-lg font-bold text-ink">
                  {ui.sealText}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="glass-teal overflow-hidden rounded-[2.25rem] p-3">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem]">
                  <Image
                    src="/images/categories/Botanicals.png"
                    alt="Falcon Herbs botanicals harvest"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
