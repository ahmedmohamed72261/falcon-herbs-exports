"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getLocalizedGalleryTwoItems } from "../data/home.data";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function MasonryGalleryTwo() {
  const { language, t } = usePreferences();
  const items = getLocalizedGalleryTwoItems(language);

  return (
    <section className="bg-[#eef4ed] py-20 lg:py-24 dark:bg-[#0d1b12]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subTitle={t.home2.gallerySub}
          title={t.home2.galleryTitle}
        />

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {items.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-[#102116]/10 bg-[#08140d] shadow-xl dark:border-white/15"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08140d]/95 via-[#08140d]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-7 text-white">
                <div>
                  <span className="inline-block rounded-full bg-[#d6a757] px-3.5 py-1 text-xs font-black text-[#102116]">
                    {item.category}
                  </span>
                  <h4 className="mt-2.5 text-2xl font-black text-white transition group-hover:text-[#d6a757]">
                    {item.title}
                  </h4>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#102116] shadow-lg transition group-hover:bg-[#d6a757]">
                  <ArrowRight className="h-5 w-5 rtl:rotate-180" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
