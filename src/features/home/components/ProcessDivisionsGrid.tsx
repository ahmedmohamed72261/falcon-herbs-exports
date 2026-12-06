"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sprout, Flame, Flower2, Leaf } from "lucide-react";
import { CATEGORIES } from "@/features/catalog/data/catalog.data";
import { localizeCategory } from "@/features/catalog/data/catalog.i18n";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";
import type { Language } from "@/lib/i18n";

const DIVISIONS_COPY: Record<
  Language,
  {
    eyebrow: string;
    heading: string;
    learnMore: string;
    guarTag: string;
    guarHeading: string;
    showcaseTag: string;
    showcaseHeading: string;
  }
> = {
  en: {
    eyebrow: "Processing Divisions",
    heading: "See What We Prepare For Global Buyers",
    learnMore: "Explore Services",
    guarTag: "Certified Guarantee",
    guarHeading: "We Guarantee 100% Pure Organic Herbs & Seeds",
    showcaseTag: "Export Showcase",
    showcaseHeading: "Signature Categories Ready For Container Loading",
  },
  ar: {
    eyebrow: "أقسام التجهيز",
    heading: "ما نجهزه خصيصاً للمستوردين والمصانع",
    learnMore: "استكشف الخدمات",
    guarTag: "ضمان الجودة",
    guarHeading: "نضمن أعشاباً وبذوراً عضوية نقية 100%",
    showcaseTag: "معرض التصدير",
    showcaseHeading: "فئات تصديرية رئيسية جاهزة للشحن الفوري",
  },
  de: {
    eyebrow: "Abteilungen",
    heading: "Spezialisierte Linien Für Internationale Einkäufer",
    learnMore: "Leistungen öffnen",
    guarTag: "Bio-Garantie",
    guarHeading: "Wir Garantieren 100 % Reine Bio-Botanicals",
    showcaseTag: "Export-Galerie",
    showcaseHeading: "Unsere Wichtigsten Exportkategorien",
  },
  fr: {
    eyebrow: "Nos Pôles",
    heading: "Lignes Dédiées Aux Acheteurs Internationaux",
    learnMore: "Voir Services",
    guarTag: "Garantie Pureté",
    guarHeading: "Plantes & Graines Biologiques Pures À 100 %",
    showcaseTag: "Vitrine Export",
    showcaseHeading: "Catégories Signatures Prêtes Pour Expédition",
  },
  es: {
    eyebrow: "Divisiones Técnicas",
    heading: "Qué Preparamos Para Compradores Globales",
    learnMore: "Ver Servicios",
    guarTag: "Garantía Orgánica",
    guarHeading: "Garantizamos Hierbas y Semillas 100 % Puras",
    showcaseTag: "Galería Export",
    showcaseHeading: "Categorías Listas Para Carga en Contenedor",
  },
};

const CAT_ICONS = [Leaf, Flame, Sprout, Flower2];

export function ProcessDivisionsGrid() {
  const { language } = usePreferences();
  const ui = DIVISIONS_COPY[language] ?? DIVISIONS_COPY.en;
  const localizedCats = CATEGORIES.slice(0, 4).map((c) =>
    localizeCategory(c, language)
  );

  return (
    <>
      {/* 4-Column Divisions Grid matching index-4.html services-secton-two */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="border-s-4 border-[#c89b3c] ps-5">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#4c7c29] dark:text-[#e0b455]">
                {ui.eyebrow}
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold uppercase text-ink sm:text-4xl">
                {ui.heading}
              </h2>
            </div>
            <Link
              href="/services"
              className="rounded-full bg-[#4c7c29] px-6 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#3b611e] dark:bg-[#c89b3c] dark:text-[#12180e]"
            >
              {ui.learnMore}
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {localizedCats.map((cat, idx) => {
              const Icon = CAT_ICONS[idx % CAT_ICONS.length];
              return (
                <Link
                  key={cat.slug}
                  href={`/products?category=${cat.slug}`}
                  className="glass-teal group flex flex-col justify-between rounded-[1.75rem] p-6 transition hover:-translate-y-1.5 hover:border-[#c89b3c]/60"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#4c7c29]/15 text-[#4c7c29] dark:bg-[#c89b3c]/20 dark:text-[#e0b455]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <ArrowRight className="h-4 w-4 text-body transition group-hover:text-[#c89b3c] rtl:rotate-180" />
                    </div>
                    <h3 className="mt-5 text-lg font-extrabold text-ink">
                      {cat.name}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-body">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Horizontal Showcase Strip (Cannafolio adaptation) */}
      <section className="py-10 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-s-4 border-[#c89b3c] ps-5">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#4c7c29] dark:text-[#e0b455]">
                {ui.showcaseTag}
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold uppercase text-ink sm:text-4xl">
                {ui.showcaseHeading}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {localizedCats.slice(0, 3).map((cat) => (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl"
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12180e]/90 via-[#12180e]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#e0b455]">
                      {cat.tagline}
                    </span>
                    <h3 className="mt-1 text-xl font-black text-white">{cat.name}</h3>
                  </div>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[#c89b3c] text-[#12180e]">
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Organic Guarantee CTA Style Two Banner */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 rounded-[2.25rem] bg-[#1b2914] p-8 text-white shadow-2xl md:flex-row sm:p-12">
            <div className="border-s-4 border-[#c89b3c] ps-5">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#e0b455]">
                {ui.guarTag}
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold uppercase sm:text-4xl">
                {ui.guarHeading}
              </h2>
            </div>
            <Link
              href="/contact"
              className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#c89b3c] text-[#12180e] shadow-lg transition hover:scale-105 hover:bg-[#e0b455]"
              aria-label={ui.learnMore}
            >
              <ArrowRight className="h-6 w-6 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
