"use client";

import Link from "next/link";
import Image from "next/image";
import { Leaf, Flame, Sprout, Flower2, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CATEGORIES } from "@/features/catalog/data/catalog.data";
import { localizeCategory } from "@/features/catalog/data/catalog.i18n";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

const CATEGORY_ICONS = {
  herbs: Leaf,
  spices: Flame,
  seeds: Sprout,
  "dried-flowers": Flower2,
} as const;

export function ServicesStyleTwo() {
  const { language, t } = usePreferences();
  const fourCategories = CATEGORIES.slice(0, 4).map((c) =>
    localizeCategory(c, language)
  );

  return (
    <section className="relative overflow-hidden py-20 lg:py-24">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#d6a757]/12 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subTitle={t.home2.servicesSub}
          title={t.home2.servicesTitle}
          description={t.home2.servicesDesc}
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {fourCategories.map((cat) => {
            const Icon =
              CATEGORY_ICONS[cat.slug as keyof typeof CATEGORY_ICONS] ?? Leaf;
            return (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className="glass-panel group relative flex flex-col justify-between overflow-hidden rounded-[2.25rem] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#d6a757]/60"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#2d6a4f]/20 bg-[#2d6a4f]/10 px-3 py-1 text-xs font-extrabold text-[#2d6a4f] dark:border-[#d6a757]/25 dark:bg-[#d6a757]/15 dark:text-[#f3d394]">
                    <Icon className="h-3.5 w-3.5" />
                    <span>0{cat.productCount >= 10 ? "" : ""}{cat.productCount}</span>
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#102116]/10 bg-white/60 text-[#102116] transition group-hover:bg-[#d6a757] group-hover:text-[#102116] dark:border-white/15 dark:bg-white/10 dark:text-white">
                    <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                  </span>
                </div>

                <div className="relative mx-auto my-6 h-40 w-40">
                  <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(214,167,87,0.22),transparent_72%)] transition duration-500 group-hover:scale-110" />
                  <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-white/80 bg-white/50 shadow-lg dark:border-white/15 dark:bg-white/10">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>

                <div className="text-center">
                  <h3 className="text-lg font-black text-[#102116] transition group-hover:text-[#2d6a4f] dark:text-[#f8f1dc] dark:group-hover:text-[#d6a757]">
                    {cat.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#566359] dark:text-white/70">
                    {cat.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
