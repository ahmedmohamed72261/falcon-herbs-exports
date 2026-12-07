"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, Globe2, ShieldCheck } from "lucide-react";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";
import type { Language } from "@/lib/i18n";

interface WaveSlide {
  badge: string;
  headlineTop: string;
  headlineGold: string;
  sub: string;
  cta: string;
  href: string;
}

const WAVE_SLIDES: Record<Language, WaveSlide[]> = {
  en: [
    {
      badge: "Egyptian Export Partner · 45+ Ports",
      headlineTop: "We Create",
      headlineGold: "Pure Botanical Export Value",
      sub: "Direct Nile Delta & Fayoum herbs, crimson hibiscus flowers, culinary spices, and optical-sorted seeds trusted by leading global buyers.",
      cta: "Explore Catalog",
      href: "/products",
    },
    {
      badge: "BRCGS · ISO 22000 · USDA Organic",
      headlineTop: "Engineered Purity",
      headlineGold: "From Field To Container",
      sub: "Every production lot passes automated laser optical sorting, rare-earth magnet screening, and accredited ISO 17025 lab testing.",
      cta: "View Certificates",
      href: "/certificates",
    },
  ],
  ar: [
    {
      badge: "شريك التصدير المصري · 45+ ميناء",
      headlineTop: "نصنع أعلى قيمة",
      headlineGold: "لتصدير الأعشاب والنباتات النقية",
      sub: "أعشاب دلتا النيل والفيوم المباشرة، أزهار الكركديه والبابونج، التوابل العطرية والبذور المفروزة لكبرى الشركات العالمية.",
      cta: "استكشف الكتالوج",
      href: "/products",
    },
    {
      badge: "BRCGS · ISO 22000 · عضوي معتمد",
      headlineTop: "نقاء تصديري متكامل",
      headlineGold: "من الحقول إلى حاويات الشحن",
      sub: "كل دفعة تخضع للفرز البصري بالليزر، كشف المعادن الدقيق، وفحوصات مختبرات ISO 17025 المعتمدة.",
      cta: "عرض الشهادات",
      href: "/certificates",
    },
  ],
  de: [
    {
      badge: "Ägyptischer Exportpartner · 45+ Häfen",
      headlineTop: "Wir Schaffen",
      headlineGold: "Echten Botanischen Exportwert",
      sub: "Kräuter aus dem Nildelta & Fayoum, Hibiskusblüten, Gewürze und optisch sortierte Saaten für führende globale Hersteller.",
      cta: "Katalog ansehen",
      href: "/products",
    },
    {
      badge: "BRCGS · ISO 22000 · Bio-Zertifiziert",
      headlineTop: "Geprüfte Reinheit",
      headlineGold: "Vom Feld Bis Zum Container",
      sub: "Jede Charge durchläuft Lasersortierung, Magnetabscheidung und akkreditierte ISO 17025 Laboranalysen.",
      cta: "Zertifikate öffnen",
      href: "/certificates",
    },
  ],
  fr: [
    {
      badge: "Partenaire Export Égyptien · 45+ Ports",
      headlineTop: "Nous Créons Une",
      headlineGold: "Valeur Botanique Pure",
      sub: "Herbes du Delta du Nil et Fayoum, hibiscus, épices culinaires et graines triées pour les grands acheteurs internationaux.",
      cta: "Explorer le Catalogue",
      href: "/products",
    },
    {
      badge: "BRCGS · ISO 22000 · Bio Certifié",
      headlineTop: "Pureté Maîtrisée",
      headlineGold: "Du Champ Au Conteneur",
      sub: "Chaque lot subit un tri optique laser, séparation magnétique et analyses accréditées ISO 17025.",
      cta: "Voir Certificats",
      href: "/certificates",
    },
  ],
  es: [
    {
      badge: "Socio Exportador · 45+ Puertos",
      headlineTop: "Creamos Auténtico",
      headlineGold: "Valor Botánico De Exportación",
      sub: "Hierbas del Delta del Nilo y Fayum, flores de hibisco, especias culinarias y semillas seleccionadas para marcas globales.",
      cta: "Explorar Catálogo",
      href: "/products",
    },
    {
      badge: "BRCGS · ISO 22000 · Orgánico",
      headlineTop: "Pureza Certificada",
      headlineGold: "Del Campo Al Contenedor",
      sub: "Cada lote pasa selección óptica láser, imanes de tierras raras y laboratorio acreditado ISO 17025.",
      cta: "Ver Certificados",
      href: "/certificates",
    },
  ],
};

const TELEMETRY_LABELS: Record<
  Language,
  {
    vars: string;
    purity: string;
    ports: string;
    leftFrame: string;
    rightFrame: string;
  }
> = {
  en: {
    vars: "Botanicals",
    purity: "Sortex Pure",
    ports: "Export Ports",
    leftFrame: "Egyptian Chamomile",
    rightFrame: "Crimson Hibiscus",
  },
  ar: {
    vars: "صنف نباتي",
    purity: "نقاء Sortex",
    ports: "ميناء تصدير",
    leftFrame: "بابونج مصري ذهبي",
    rightFrame: "أزهار كركديه كاملة",
  },
  de: {
    vars: "Botanicals",
    purity: "Sortex-Rein",
    ports: "Zielhäfen",
    leftFrame: "Ägyptische Kamille",
    rightFrame: "Hibiskusblüten",
  },
  fr: {
    vars: "Botaniques",
    purity: "Pureté Sortex",
    ports: "Ports Export",
    leftFrame: "Camomille d'Égypte",
    rightFrame: "Fleurs d'Hibiscus",
  },
  es: {
    vars: "Botánicos",
    purity: "Pureza Sortex",
    ports: "Puertos",
    leftFrame: "Manzanilla Egipcia",
    rightFrame: "Flores de Hibisco",
  },
};

const HERO_CERTS = [
  { src: "/images/certificates/brcgs.svg", alt: "BRCGS" },
  { src: "/images/certificates/iso-22000.svg", alt: "ISO 22000" },
  { src: "/images/certificates/fda.svg", alt: "FDA" },
  { src: "/images/certificates/organic-nop.svg", alt: "USDA Organic" },
];

const BG_SCENES = ["/images/ai/hero-2.jpg", "/images/categories/Dried_Flowers.png"];

export function HeroWaveBanner() {
  const [active, setActive] = useState(0);
  const { language, t } = usePreferences();

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % BG_SCENES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const slides = WAVE_SLIDES[language] ?? WAVE_SLIDES.en;
  const current = slides[active] ?? slides[0];
  const labels = TELEMETRY_LABELS[language] ?? TELEMETRY_LABELS.en;

  return (
    <section className="relative -mt-[64px] overflow-hidden bg-[#12180e] pb-24 pt-[96px] text-white sm:-mt-[76px] sm:pb-36 sm:pt-[132px]">
      {/* Cinema Backdrop + Warm Olive Forest & Antique Brass Radial Glow */}
      <div className="pointer-events-none absolute inset-0">
        {BG_SCENES.map((src, idx) => (
          <Image
            key={src}
            src={src}
            alt={current.headlineGold}
            fill
            sizes="100vw"
            className={`object-cover object-center transition-opacity duration-1000 ${idx === active ? "opacity-30" : "opacity-0"
              }`}
            priority={idx === 0}
          />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(18,24,14,0.9)_0%,rgba(27,41,20,0.72)_52%,rgba(18,24,14,0.92)_100%)]" />
      <div className="pointer-events-none absolute left-1/2 top-16 h-[440px] w-[440px] -translate-x-1/2 rounded-full bg-[#c89b3c]/28 blur-[145px]" />

      {/* Centered Cinema Crown with Flanked Polaroid Frames */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex items-center justify-center">
          {/* Left Flank Tilted Polaroid Glass Card (Desktop XL) */}
          <div className="animate-float-gentle pointer-events-none absolute start-2 top-8 hidden w-56 -rotate-6 rounded-3xl border border-white/25 bg-white/[0.08] p-2.5 shadow-2xl backdrop-blur-2xl xl:block">
            <div className="relative aspect-[4/4.6] overflow-hidden rounded-2xl">
              <Image
                src="/images/ai/about-inset.jpg"
                alt={labels.leftFrame}
                fill
                sizes="224px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12180e]/85 via-transparent to-transparent" />
              <span className="absolute inset-x-0 bottom-3 px-3 text-xs font-extrabold text-[#f0d084]">
                {labels.leftFrame}
              </span>
            </div>
          </div>

          {/* Right Flank Tilted Polaroid Glass Card (Desktop XL) */}
          <div className="animate-float-gentle pointer-events-none absolute end-2 top-12 hidden w-56 rotate-6 rounded-3xl border border-white/25 bg-white/[0.08] p-2.5 shadow-2xl backdrop-blur-2xl xl:block">
            <div className="relative aspect-[4/4.6] overflow-hidden rounded-2xl">
              <Image
                src="/images/categories/Dried_Flowers.png"
                alt={labels.rightFrame}
                fill
                sizes="224px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12180e]/85 via-transparent to-transparent" />
              <span className="absolute inset-x-0 bottom-3 px-3 text-xs font-extrabold text-[#f0d084]">
                {labels.rightFrame}
              </span>
            </div>
          </div>

          {/* Centered Hero Content */}
          <div className="mx-auto w-full max-w-4xl text-center">
            <div className="flex min-h-[195px] flex-col items-center justify-center sm:min-h-[265px] lg:min-h-[285px]">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#c89b3c]/45 bg-[#c89b3c]/15 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#f0d084] backdrop-blur-xl sm:px-4 sm:text-xs sm:tracking-[0.18em]">
                <Award className="h-3.5 w-3.5 shrink-0 text-[#c89b3c]" />
                <span>{current.badge}</span>
              </span>

              <h1 className="mt-5 font-display text-3xl font-bold uppercase leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]">
                <span className="block">{current.headlineTop}</span>
                <span className="mt-1.5 block bg-gradient-to-r from-[#f0d084] via-[#c89b3c] to-[#fbbf24] bg-clip-text text-transparent">
                  {current.headlineGold}
                </span>
              </h1>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:mt-5 sm:text-lg">
                {current.sub}
              </p>
            </div>

            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-7 sm:flex-row sm:gap-4">
              <Link
                href={current.href}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#c89b3c] px-7 py-3.5 text-sm font-black text-[#12180e] shadow-[0_14px_34px_rgba(200,155,60,0.35)] transition hover:-translate-y-0.5 hover:bg-[#e0b455] sm:w-auto"
              >
                <span>{current.cta}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white/20 sm:w-auto"
              >
                <Globe2 className="h-4 w-4 text-[#e0b455]" />
                <span>{t.getQuote}</span>
              </Link>
            </div>

            {/* Mobile & Tablet 2-Card Botanical Preview Strip */}
            <div className="mx-auto mt-7 grid max-w-md grid-cols-2 gap-3 xl:hidden">
              <div className="overflow-hidden rounded-2xl border border-white/20 bg-white/[0.08] p-1.5 backdrop-blur-xl">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <Image
                    src="/images/ai/about-inset.jpg"
                    alt={labels.leftFrame}
                    fill
                    sizes="(max-width: 768px) 45vw, 220px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12180e]/85 via-transparent to-transparent" />
                  <span className="absolute inset-x-0 bottom-2 px-2 text-[11px] font-extrabold text-[#f0d084]">
                    {labels.leftFrame}
                  </span>
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/20 bg-white/[0.08] p-1.5 backdrop-blur-xl">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <Image
                    src="/images/categories/Dried_Flowers.png"
                    alt={labels.rightFrame}
                    fill
                    sizes="(max-width: 768px) 45vw, 220px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12180e]/85 via-transparent to-transparent" />
                  <span className="absolute inset-x-0 bottom-2 px-2 text-[11px] font-extrabold text-[#f0d084]">
                    {labels.rightFrame}
                  </span>
                </div>
              </div>
            </div>

            {/* Unified Centered Telemetry & Certifications Frosted Dock */}
            <div className="mx-auto mt-7 flex max-w-2xl flex-col items-center justify-between gap-4 rounded-3xl border border-white/20 bg-white/[0.08] px-4 py-4 shadow-2xl backdrop-blur-2xl sm:mt-10 sm:flex-row sm:gap-5 sm:px-6 sm:py-3.5">
              <div className="grid w-full grid-cols-3 divide-x divide-white/15 rtl:divide-x-reverse sm:flex sm:w-auto sm:items-center sm:gap-5 sm:divide-x-0">
                <div className="text-center sm:text-start">
                  <span className="block font-display text-lg font-bold text-[#e0b455] sm:inline sm:text-xl">
                    51+
                  </span>
                  <span className="mt-0.5 block text-[10px] font-bold text-white/80 sm:ms-1.5 sm:mt-0 sm:inline sm:text-[11px]">
                    {labels.vars}
                  </span>
                </div>
                <span className="hidden h-5 w-px bg-white/15 sm:block" />
                <div className="text-center sm:text-start">
                  <span className="block font-display text-lg font-bold text-[#e0b455] sm:inline sm:text-xl">
                    99.5%
                  </span>
                  <span className="mt-0.5 block text-[10px] font-bold text-white/80 sm:ms-1.5 sm:mt-0 sm:inline sm:text-[11px]">
                    {labels.purity}
                  </span>
                </div>
                <span className="hidden h-5 w-px bg-white/15 sm:block" />
                <div className="text-center sm:text-start">
                  <span className="block font-display text-lg font-bold text-[#e0b455] sm:inline sm:text-xl">
                    45+
                  </span>
                  <span className="mt-0.5 block text-[10px] font-bold text-white/80 sm:ms-1.5 sm:mt-0 sm:inline sm:text-[11px]">
                    {labels.ports}
                  </span>
                </div>
              </div>

              <Link
                href="/certificates"
                className="flex items-center gap-2 border-t border-white/15 pt-3 sm:border-s sm:border-t-0 sm:ps-4 sm:pt-0"
              >
                <ShieldCheck className="h-4 w-4 text-[#c89b3c]" />
                <div className="flex items-center -space-x-1.5 rtl:space-x-reverse">
                  {HERO_CERTS.map((cert) => (
                    <div
                      key={cert.alt}
                      className="relative h-6 w-6 overflow-hidden rounded-full border border-[#12180e] bg-white p-0.5"
                    >
                      <Image
                        src={cert.src}
                        alt={cert.alt}
                        fill
                        sizes="24px"
                        className="object-contain p-0.5"
                      />
                    </div>
                  ))}
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Curved SVG Wave Shape from index-4.html */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 overflow-hidden leading-none">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          className="h-14 w-full fill-[#fbfaf5] dark:fill-[#12180e] sm:h-20"
        >
          <path d="M500,97C126.7,96.3,0.8,19.8,0,0v100l1000,0V1C1000,19.4,873.3,97.8,500,97z" />
        </svg>
      </div>
    </section>
  );
}
