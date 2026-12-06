"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin, Calendar, Package, Layers } from "lucide-react";
import type { Product } from "../types/catalog.types";
import { getCategoryLabel, localizeProduct } from "../data/catalog.i18n";
import { ContactForm } from "@/features/contact/components/ContactForm";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function ProductDetailView({ product }: { product: Product }) {
  const { language, t } = usePreferences();
  const localized = localizeProduct(product, language);
  const categoryLabel = getCategoryLabel(product.category, language);

  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href={`/products?category=${product.category}`}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#2d6a4f] hover:underline dark:text-[#d6a757]"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
          {t.catalogUI.backToCatalog} ({categoryLabel})
        </Link>

        <div className="glass-panel mt-8 grid grid-cols-1 gap-10 rounded-[2rem] p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#eef4ed] dark:bg-[#08140d]">
              <Image
                src={localized.image}
                alt={localized.name}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="eyebrow">{categoryLabel}</span>
            <h1 className="mt-4 text-3xl font-black text-[#102116] sm:text-4xl dark:text-[#f8f1dc]">
              {localized.name}
            </h1>
            <p className="mt-1 text-base italic text-[#2d6a4f] dark:text-[#d6a757]">
              {localized.scientificName}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#566359] dark:text-white/75">
              {localized.shortDescription}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#102116]/10 bg-white/70 p-4 dark:border-white/12 dark:bg-white/[0.05]">
                <span className="flex items-center gap-1.5 text-xs font-bold uppercase text-[#2d6a4f] dark:text-[#d6a757]">
                  <MapPin className="h-3.5 w-3.5" />
                  {t.catalogUI.originLabel}
                </span>
                <p className="mt-1 text-sm font-bold text-[#102116] dark:text-[#f8f1dc]">
                  {localized.origin}
                </p>
              </div>
              <div className="rounded-xl border border-[#102116]/10 bg-white/70 p-4 dark:border-white/12 dark:bg-white/[0.05]">
                <span className="flex items-center gap-1.5 text-xs font-bold uppercase text-[#2d6a4f] dark:text-[#d6a757]">
                  <Calendar className="h-3.5 w-3.5" />
                  {t.catalogUI.harvestLabel}
                </span>
                <p className="mt-1 text-sm font-bold text-[#102116] dark:text-[#f8f1dc]">
                  {localized.harvestSeason}
                </p>
              </div>
              <div className="rounded-xl border border-[#102116]/10 bg-white/70 p-4 dark:border-white/12 dark:bg-white/[0.05]">
                <span className="flex items-center gap-1.5 text-xs font-bold uppercase text-[#2d6a4f] dark:text-[#d6a757]">
                  <Package className="h-3.5 w-3.5" />
                  {t.catalogUI.packagingLabel}
                </span>
                <p className="mt-1 text-sm font-bold text-[#102116] dark:text-[#f8f1dc]">
                  {localized.packaging}
                </p>
              </div>
              <div className="rounded-xl border border-[#102116]/10 bg-white/70 p-4 dark:border-white/12 dark:bg-white/[0.05]">
                <span className="flex items-center gap-1.5 text-xs font-bold uppercase text-[#2d6a4f] dark:text-[#d6a757]">
                  <Layers className="h-3.5 w-3.5" />
                  {t.catalogUI.formsLabel}
                </span>
                <p className="mt-1 text-sm font-bold text-[#102116] dark:text-[#f8f1dc]">
                  {localized.forms.join(" · ")}
                </p>
              </div>
            </div>

            <div className="mt-10 border-t border-[#102116]/10 pt-8 dark:border-white/15">
              <h2 className="text-xl font-black text-[#102116] dark:text-[#f8f1dc]">
                {t.catalogUI.requestSpecHeading}
              </h2>
              <ContactForm key={language} defaultProduct={localized.name} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
