"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { BANNER_TWO_SLIDES } from "../data/home.data";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";
import type { Language } from "@/lib/i18n";

const HERO_UI_COPY: Record<
  Language,
  {
    purityBadge: string;
    varietiesStat: string;
    purityStat: string;
    portsStat: string;
    bullets: [string, string];
    slideLabels: string[];
    slideSubs: string[];
  }
> = {
  en: {
    purityBadge: "99.5% Sortex Pure",
    varietiesStat: "Varieties",
    purityStat: "Purity",
    portsStat: "Ports",
    bullets: [
      "Direct Nile Delta & Fayoum farm-to-container traceability",
      "11 International Food Safety & Organic Audits (BRCGS · ISO · FDA)",
    ],
    slideLabels: ["Botanical Apothecary", "Sun-Dried Flowers", "Direct Harvest"],
    slideSubs: [
      "Fayoum & Nile Delta",
      "Chamomile & Hibiscus",
      "Seeds & Legumes",
    ],
  },
  ar: {
    purityBadge: "نقاء Sortex 99.5%",
    varietiesStat: "صنف نباتي",
    purityStat: "نقاء",
    portsStat: "ميناء",
    bullets: [
      "تتبع كامل ومباشر للشحنات من مزارع الفيوم والدلتا حتى الميناء",
      "معتمدون من BRCGS و FSSC 22000 و ISO 22000 و FDA والعضوية الدولية",
    ],
    slideLabels: ["الأعشاب العطرية", "الأزهار المجففة", "الحصاد المعتمد"],
    slideSubs: ["الفيوم ودلتا النيل", "بابونج وكركديه", "بذور وبقوليات"],
  },
  de: {
    purityBadge: "99,5 % Sortex-Rein",
    varietiesStat: "Sorten",
    purityStat: "Reinheit",
    portsStat: "Häfen",
    bullets: [
      "Lückenlose Rückverfolgbarkeit vom Nildelta bis zum Exportcontainer",
      "11 internationale Zertifizierungen (BRCGS · ISO 22000 · FDA · Bio)",
    ],
    slideLabels: ["Kräuterauswahl", "Sonnenblüten", "Direkternte"],
    slideSubs: ["Fayoum & Nildelta", "Kamille & Hibiskus", "Saaten & Saubohne"],
  },
  fr: {
    purityBadge: "Pureté 99,5 % Sortex",
    varietiesStat: "Variétés",
    purityStat: "Pureté",
    portsStat: "Ports",
    bullets: [
      "Traçabilité directe du Delta du Nil et Fayoum jusqu'au port",
      "11 audits internationaux de sécurité & bio (BRCGS · ISO · FDA)",
    ],
    slideLabels: ["Herbes Botaniques", "Fleurs Séchées", "Récolte Directe"],
    slideSubs: ["Fayoum & Nil", "Camomille & Hibiscus", "Graines & Légumineuses"],
  },
  es: {
    purityBadge: "Pureza 99,5 % Sortex",
    varietiesStat: "Variedades",
    purityStat: "Pureza",
    portsStat: "Puertos",
    bullets: [
      "Trazabilidad directa del Valle del Nilo y Fayum al contenedor",
      "11 certificaciones internacionales (BRCGS · ISO 22000 · FDA · Orgánico)",
    ],
    slideLabels: ["Boticario Botánico", "Flores Secas", "Cosecha Directa"],
    slideSubs: ["Fayum y Nilo", "Manzanilla e Hibisco", "Semillas y Legumbres"],
  },
};

const PHOTO_SLIDES = [
  "/images/ai/hero-2.jpg",
  "/images/categories/Dried_Flowers.png",
  "/images/categories/Botanicals.png",
];

const HERO_CERTS = [
  { src: "/images/certificates/brcgs.svg", alt: "BRCGS" },
  { src: "/images/certificates/iso-22000.svg", alt: "ISO 22000" },
  { src: "/images/certificates/fda.svg", alt: "FDA" },
  { src: "/images/certificates/organic-nop.svg", alt: "USDA Organic" },
];

const MARQUEE_CERTS = [
  "HACCP CERTIFIED",
  "ISO 22000",
  "BRCGS AA GRADE",
  "FSSC 22000",
  "FDA REGISTERED",
  "USDA ORGANIC",
  "EU COMPLIANT MRLs",
  "HALAL & KOSHER",
];

export function HeroBannerTwo() {
  const [active, setActive] = useState(0);
  const { t, language } = usePreferences();

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % BANNER_TWO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const ui = HERO_UI_COPY[language] ?? HERO_UI_COPY.en;
  const currentMeta = BANNER_TWO_SLIDES[active];
  const currentCopy = t.home2.slides[active] ?? t.home2.slides[0];

  return (
    <section className="relative isolate -mt-[76px] overflow-hidden bg-[#06130b] pt-[104px] text-white">
      {/* Luminous Emerald & Saffron Aurora Glow Orbs */}
      <div className="pointer-events-none absolute -start-32 top-8 h-[420px] w-[420px] rounded-full bg-[#2d6a4f]/40 blur-[140px]" />
      <div className="pointer-events-none absolute -end-20 top-16 h-[440px] w-[440px] rounded-full bg-[#d6a757]/28 blur-[145px]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Open, Breathable Editorial Grid (Zero Clunky Box Wrapper) */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 lg:px-8 lg:pb-16 lg:pt-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Narrative & CTA Column */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d6a757]/40 bg-white/[0.08] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#f3d394] backdrop-blur-xl">
              <Award className="h-3.5 w-3.5 text-[#d6a757]" />
              {t.brandTagline}
            </span>

            <h1 className="mt-6 font-display text-3xl font-black leading-[1.2] tracking-tight text-white sm:text-5xl xl:text-[3.4rem]">
              <span className="block">{currentCopy.titleLight}</span>
              <span className="mt-1.5 block bg-gradient-to-r from-[#f4d799] via-[#d6a757] to-[#e9c87b] bg-clip-text text-transparent">
                {currentCopy.titleBold}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              {currentCopy.description}
            </p>

            <div className="mt-5 space-y-2">
              {ui.bullets.map((bullet) => (
                <div
                  key={bullet}
                  className="flex items-center gap-2.5 text-sm font-semibold text-white/85"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#d6a757]" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>

            {/* Primary Liquid-Gold & Frosted Glass CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href={currentMeta.ctaHref} className="btn-primary whitespace-nowrap">
                <span>{currentCopy.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.09] px-7 py-3 text-sm font-bold text-white backdrop-blur-2xl transition hover:-translate-y-0.5 hover:border-[#d6a757]/60 hover:bg-white/18"
              >
                <span>{t.getQuote}</span>
                <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" />
              </Link>
            </div>

            {/* Sleek Glassmorphic Stats Bar */}
            <div className="mt-9 inline-flex flex-wrap items-center gap-6 rounded-3xl border border-white/15 bg-white/[0.06] px-6 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-2xl">
              <div>
                <span className="font-display text-2xl font-black text-[#e3bd72] sm:text-3xl">
                  51+
                </span>
                <span className="ms-2 text-xs font-bold text-white/75">
                  {ui.varietiesStat}
                </span>
              </div>
              <span className="h-6 w-px bg-white/15" />
              <div>
                <span className="font-display text-2xl font-black text-[#e3bd72] sm:text-3xl">
                  99.5%
                </span>
                <span className="ms-2 text-xs font-bold text-white/75">
                  {ui.purityStat}
                </span>
              </div>
              <span className="h-6 w-px bg-white/15" />
              <div>
                <span className="font-display text-2xl font-black text-[#e3bd72] sm:text-3xl">
                  45+
                </span>
                <span className="ms-2 text-xs font-bold text-white/75">
                  {ui.portsStat}
                </span>
              </div>
            </div>
          </div>

          {/* Showcase Photography Stage (Edge-to-Edge Vivid Photos — Zero Cropped Posters!) */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-[520px]">
              {/* Soft Tilted Glass Depth Pane Behind Photo */}
              <div className="pointer-events-none absolute -inset-3 rotate-2 rounded-[2.75rem] border border-white/15 bg-white/[0.04] backdrop-blur-xl" />

              {/* Frosted Glass Photo Frame */}
              <div className="relative overflow-hidden rounded-[2.25rem] border border-white/25 bg-white/[0.08] p-2.5 shadow-[0_32px_90px_rgba(0,0,0,0.5)] backdrop-blur-2xl">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
                  {PHOTO_SLIDES.map((src, index) => (
                    <div
                      key={src}
                      className={`absolute inset-0 transition-all duration-700 ${index === active
                        ? "scale-100 opacity-100"
                        : "pointer-events-none scale-105 opacity-0"
                        }`}
                    >
                      <Image
                        src={src}
                        alt={ui.slideLabels[index] ?? currentCopy.titleBold}
                        fill
                        sizes="(max-width: 1024px) 100vw, 520px"
                        className="object-cover object-center"
                        priority={index === 0}
                      />
                    </div>
                  ))}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06130b]/75 via-transparent to-black/15" />

                  {/* Bottom Photo Caption */}
                  <div className="absolute inset-x-0 bottom-0 p-5 text-end">
                    <span className="block text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#f3d394]">
                      0{active + 1} · {ui.slideSubs[active]}
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Top-End Sortex Glass Pill */}
              <div className="animate-float-gentle absolute -end-2 -top-4 inline-flex items-center gap-1.5 rounded-full border border-[#d6a757]/50 bg-[#08160d]/85 px-4 py-2 text-xs font-extrabold text-[#f3d394] shadow-xl backdrop-blur-2xl sm:-end-4">
                <Sparkles className="h-3.5 w-3.5 text-[#d6a757]" />
                <span>{ui.purityBadge}</span>
              </div>

              {/* Floating Bottom-Start Glass Certificates Pill */}
              <Link
                href="/certificates"
                className="animate-float-delayed absolute -bottom-4 -start-2 flex items-center gap-2.5 rounded-full border border-white/25 bg-[#08160d]/85 px-3.5 py-2 shadow-2xl backdrop-blur-2xl transition hover:border-[#d6a757]/70 sm:-start-5"
              >
                <div className="flex items-center -space-x-1.5 rtl:space-x-reverse">
                  {HERO_CERTS.map((cert) => (
                    <div
                      key={cert.alt}
                      className="relative h-7 w-7 overflow-hidden rounded-full border border-[#08160d] bg-white p-1"
                    >
                      <Image
                        src={cert.src}
                        alt={cert.alt}
                        fill
                        sizes="28px"
                        className="object-contain p-0.5"
                      />
                    </div>
                  ))}
                </div>
                <span className="text-xs font-bold text-white">
                  {t.home2.verifiedSafety}
                </span>
              </Link>
            </div>

            {/* Clean Circular Photo Thumbnail Slide Pills */}
            <div className="mx-auto mt-9 flex max-w-[520px] flex-wrap items-center justify-center gap-2.5">
              {PHOTO_SLIDES.map((src, idx) => {
                const isActive = idx === active;
                return (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActive(idx)}
                    className={`flex items-center gap-2.5 rounded-full border px-3 py-1.5 backdrop-blur-xl transition ${isActive
                      ? "border-[#d6a757] bg-white/[0.16] shadow-lg"
                      : "border-white/15 bg-white/[0.06] hover:border-white/35 hover:bg-white/[0.11]"
                      }`}
                  >
                    <div className="relative h-7 w-7 overflow-hidden rounded-full border border-white/25">
                      <Image
                        src={src}
                        alt={ui.slideLabels[idx] ?? ""}
                        fill
                        sizes="28px"
                        className="object-cover"
                      />
                    </div>
                    <span className="pe-1 text-xs font-bold text-white">
                      {ui.slideLabels[idx]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Translucent Glass Certification Marquee */}
      <div
        dir="ltr"
        className="relative z-10 overflow-hidden border-t border-white/10 bg-white/[0.04] py-3.5 backdrop-blur-xl"
      >
        <div className="marquee-mask overflow-hidden">
          <div className="animate-marquee flex w-max items-center">
            {[0, 1, 2].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center">
                {MARQUEE_CERTS.map((label) => (
                  <span
                    key={`${dup}-${label}`}
                    className="mx-7 inline-flex items-center gap-2 whitespace-nowrap text-xs font-extrabold uppercase tracking-wider text-white/80"
                  >
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#d6a757]" />
                    <span>{label}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
