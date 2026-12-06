"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FileText, Calendar, ArrowRight, CheckCircle2 } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "../data/catalog.data";
import { localizeCategory, localizeProduct } from "../data/catalog.i18n";
import { getLocalizedCatalogEditions } from "../data/catalog-editions.data";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function ExportCatalogView() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const { language, t } = usePreferences();

  const editions = getLocalizedCatalogEditions(language, "p2");
  const categories = CATEGORIES.map((c) => localizeCategory(c, language));
  const tableProducts = (
    activeCategory === "all"
      ? PRODUCTS.slice(0, 18)
      : PRODUCTS.filter((p) => p.category === activeCategory)
  ).map((p) => localizeProduct(p, language));

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {editions.map((edition) => (
            <div
              key={edition.id}
              className="glass-panel group overflow-hidden rounded-[1.75rem] transition-all duration-300 hover:-translate-y-1.5"
            >
              <div className="relative h-64 overflow-hidden bg-[#eef4ed] dark:bg-[#08140d]">
                <Image
                  src={edition.coverImage}
                  alt={edition.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08140d]/80 via-transparent to-transparent" />
                <span className="absolute start-6 top-5 inline-flex items-center gap-1.5 rounded-full bg-[#d6a757] px-3.5 py-1 text-xs font-black text-[#102116]">
                  <FileText className="h-3.5 w-3.5" />
                  {edition.version}
                </span>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-black text-[#102116] dark:text-[#f8f1dc]">
                  {edition.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#566359] dark:text-white/70">
                  {edition.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {edition.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1 rounded-full bg-[#2d6a4f]/10 px-3 py-1 text-xs font-bold text-[#2d6a4f] dark:bg-[#d6a757]/15 dark:text-[#d6a757]"
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href={
                      edition.categoryFilter === "all"
                        ? "/products"
                        : `/products?category=${edition.categoryFilter}`
                    }
                    className="btn-primary flex-1"
                  >
                    {t.catalogUI.browseProductsBtn}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-full border border-[#102116]/15 bg-white px-5 py-3 text-sm font-bold text-[#102116] transition hover:border-[#2d6a4f] dark:border-white/15 dark:bg-white/10 dark:text-[#f8f1dc]"
                  >
                    {t.catalogUI.requestPdfBtn}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="glass-panel mt-16 rounded-[2rem] p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#102116]/10 pb-6 md:flex-row md:items-center dark:border-white/15">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#2d6a4f] dark:text-[#d6a757]">
                <Calendar className="h-3.5 w-3.5" />
                {t.catalogUI.matrixEyebrow}
              </span>
              <h2 className="mt-1 text-2xl font-black text-[#102116] sm:text-3xl dark:text-[#f8f1dc]">
                {t.catalogUI.matrixTitle}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${activeCategory === "all"
                    ? "bg-[#d6a757] text-[#102116]"
                    : "bg-[#eef4ed] text-[#102116] dark:bg-white/10 dark:text-[#f8f1dc]"
                  }`}
              >
                {t.catalogUI.featuredTab}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setActiveCategory(cat.slug)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${activeCategory === cat.slug
                      ? "bg-[#d6a757] text-[#102116]"
                      : "bg-[#eef4ed] text-[#102116] dark:bg-white/10 dark:text-[#f8f1dc]"
                    }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[680px] text-start text-sm">
              <thead>
                <tr className="border-b border-[#102116]/10 text-xs font-extrabold uppercase tracking-wider text-[#566359] dark:border-white/15 dark:text-[#d6a757]">
                  <th className="py-3 pe-4">{t.catalogUI.colProduct}</th>
                  <th className="py-3 pe-4">{t.catalogUI.colOrigin}</th>
                  <th className="py-3 pe-4">{t.catalogUI.colSeason}</th>
                  <th className="py-3 pe-4">{t.catalogUI.colForms}</th>
                  <th className="py-3">{t.catalogUI.colPackaging}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#102116]/8 dark:divide-white/10">
                {tableProducts.map((product) => (
                  <tr
                    key={product.slug}
                    className="transition hover:bg-[#eef4ed]/60 dark:hover:bg-white/[0.04]"
                  >
                    <td className="py-3.5 pe-4">
                      <Link
                        href={`/products/${product.slug}`}
                        className="font-extrabold text-[#102116] hover:text-[#2d6a4f] dark:text-[#f8f1dc] dark:hover:text-[#d6a757]"
                      >
                        {product.name}
                      </Link>
                      <span className="block text-xs italic text-[#566359] dark:text-white/60">
                        {product.scientificName}
                      </span>
                    </td>
                    <td className="py-3.5 pe-4 text-[#566359] dark:text-white/75">
                      {product.origin}
                    </td>
                    <td className="py-3.5 pe-4 font-semibold text-[#2d6a4f] dark:text-[#d6a757]">
                      {product.harvestSeason}
                    </td>
                    <td className="py-3.5 pe-4 text-xs text-[#102116] dark:text-[#f8f1dc]">
                      {product.forms.join(", ")}
                    </td>
                    <td className="py-3.5 text-xs text-[#566359] dark:text-white/65">
                      {product.packaging}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
