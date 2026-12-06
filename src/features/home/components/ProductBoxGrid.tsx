"use client";

import Link from "next/link";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PRODUCTS } from "@/features/catalog/data/catalog.data";
import { getCategoryLabel, localizeProduct } from "@/features/catalog/data/catalog.i18n";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

const P2_FEATURED_SLUGS = [
  "chamomile",
  "fennel",
  "rosemary",
  "hibiscus",
  "cumin",
  "flax_seeds",
];

export function ProductBoxGrid() {
  const { language, t } = usePreferences();
  const items = P2_FEATURED_SLUGS.map((slug) =>
    PRODUCTS.find((p) => p.slug === slug)
  )
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((p) => localizeProduct(p, language));

  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subTitle={t.home2.productsSub}
          title={t.home2.productsTitle}
          description={t.home2.productsDesc}
        />

        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {items.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="glass-panel group rounded-[1.75rem] p-5 text-center transition hover:-translate-y-1.5 hover:border-[#d6a757]/60"
            >
              <div className="relative mx-auto h-24 w-24 overflow-hidden rounded-2xl bg-[#eef4ed] dark:bg-white/10">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition duration-300 group-hover:scale-110"
                />
              </div>
              <h5 className="mt-4 text-sm font-black text-[#102116] transition group-hover:text-[#2d6a4f] dark:text-[#f8f1dc] dark:group-hover:text-[#d6a757]">
                {product.name}
              </h5>
              <span className="mt-1 block text-[11px] font-semibold uppercase tracking-wider text-[#2d6a4f] dark:text-[#d6a757]">
                {getCategoryLabel(product.category, language)}
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/products" className="btn-primary">
            {t.home2.browseAll51}
          </Link>
        </div>
      </div>
    </section>
  );
}
