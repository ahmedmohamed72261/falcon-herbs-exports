"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, ArrowRight, Package } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "../data/catalog.data";
import {
  getCategoryLabel,
  localizeCategory,
  localizeProduct,
} from "../data/catalog.i18n";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

interface CatalogBrowserProps {
  initialCategory?: string;
}

export function CatalogBrowser({ initialCategory = "all" }: CatalogBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [query, setQuery] = useState("");
  const { language, t } = usePreferences();

  const localizedCategories = useMemo(
    () => CATEGORIES.map((c) => localizeCategory(c, language)),
    [language]
  );

  const filteredProducts = useMemo(() => {
    return PRODUCTS.map((p) => localizeProduct(p, language)).filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.scientificName.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query, language]);

  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {localizedCategories.map((category) => {
            const active = selectedCategory === category.slug;
            return (
              <button
                key={category.slug}
                type="button"
                onClick={() =>
                  setSelectedCategory(active ? "all" : category.slug)
                }
                className={`group overflow-hidden rounded-2xl border p-3 text-start transition ${active
                    ? "border-[#d6a757] bg-[#102116] text-white shadow-lg dark:bg-[#d6a757] dark:text-[#102116]"
                    : "glass-panel text-[#102116] hover:border-[#d6a757]/60 dark:text-[#f8f1dc]"
                  }`}
              >
                <div className="relative h-24 w-full overflow-hidden rounded-xl bg-[#eef4ed] dark:bg-white/10">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition group-hover:scale-105"
                  />
                </div>
                <p className="mt-2.5 text-sm font-black">{category.name}</p>
                <span
                  className={`text-xs font-semibold ${active
                      ? "text-[#d6a757] dark:text-[#102116]/80"
                      : "text-[#2d6a4f] dark:text-[#d6a757]"
                    }`}
                >
                  {category.productCount} {t.catalogUI.itemsSuffix}
                </span>
              </button>
            );
          })}
        </div>

        <div className="glass-panel mt-10 flex flex-col justify-between gap-4 rounded-2xl p-4 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${selectedCategory === "all"
                  ? "bg-[#d6a757] text-[#102116]"
                  : "bg-[#eef4ed] text-[#102116] hover:bg-[#d6a757]/25 dark:bg-white/10 dark:text-[#f8f1dc]"
                }`}
            >
              {t.catalogUI.allCountLabel} ({PRODUCTS.length})
            </button>
            {localizedCategories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${selectedCategory === cat.slug
                    ? "bg-[#d6a757] text-[#102116]"
                    : "bg-[#eef4ed] text-[#102116] hover:bg-[#d6a757]/25 dark:bg-white/10 dark:text-[#f8f1dc]"
                  }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#566359] dark:text-white/50" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.catalogUI.searchPlaceholder}
              className="w-full rounded-full border border-[#102116]/12 bg-white py-2.5 pe-4 ps-10 text-sm text-[#102116] placeholder:text-[#566359]/70 focus:border-[#2d6a4f] focus:outline-none dark:border-white/15 dark:bg-white/10 dark:text-[#f8f1dc] dark:placeholder:text-white/50"
            />
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="glass-panel mt-12 rounded-[2rem] p-12 text-center">
            <p className="text-lg font-bold text-[#102116] dark:text-[#f8f1dc]">
              {t.catalogUI.noResults}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setQuery("");
              }}
              className="btn-primary mt-4"
            >
              {t.catalogUI.resetFilters}
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="glass-panel group flex flex-col overflow-hidden rounded-[1.75rem] transition hover:-translate-y-1.5"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#eef4ed] dark:bg-[#08140d]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute start-3 top-3 rounded-full bg-[#d6a757] px-3 py-1 text-[11px] font-black uppercase tracking-wider text-[#102116]">
                    {getCategoryLabel(product.category, language)}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-black text-[#102116] transition group-hover:text-[#2d6a4f] dark:text-[#f8f1dc] dark:group-hover:text-[#d6a757]">
                    {product.name}
                  </h3>
                  <p className="text-xs italic text-[#2d6a4f] dark:text-[#d6a757]">
                    {product.scientificName}
                  </p>
                  <p className="mt-2.5 line-clamp-2 flex-1 text-sm leading-relaxed text-[#566359] dark:text-white/70">
                    {product.shortDescription}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-[#102116]/10 pt-3 text-xs font-bold text-[#102116] dark:border-white/10 dark:text-[#f8f1dc]">
                    <span className="flex items-center gap-1">
                      <Package className="h-3.5 w-3.5 text-[#2d6a4f] dark:text-[#d6a757]" />
                      {product.forms[0]}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#2d6a4f] dark:text-[#d6a757]">
                      {t.catalogUI.specsLabel}
                      <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
