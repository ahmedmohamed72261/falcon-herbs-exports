"use client";

import Link from "next/link";
import Image from "next/image";
import { Check } from "lucide-react";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function AboutStyleTwo() {
  const { t } = usePreferences();

  return (
    <section className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <h2 className="text-3xl font-black leading-tight text-[#102116] dark:text-[#f8f1dc]">
              {t.home2.aboutTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#566359] dark:text-white/70">
              {t.home2.aboutDesc}
            </p>
            <ul className="mt-5 space-y-2.5">
              {t.home2.aboutBullets.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm font-bold text-[#102116] dark:text-[#f8f1dc]"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2d6a4f] text-white dark:bg-[#d6a757] dark:text-[#102116]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/about" className="btn-primary mt-7">
              {t.home2.discoverMore}
            </Link>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2rem] border border-[#102116]/10 shadow-[0_30px_90px_rgba(16,33,22,0.18)] dark:border-white/15">
              <Image
                src="/images/categories/Botanicals.png"
                alt="Falcon Herbs botanicals and organic spice collection"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="glass-panel space-y-7 divide-y divide-[#102116]/10 rounded-[2rem] p-7 dark:divide-white/10">
              <div>
                <div className="text-5xl font-black text-[#102116] dark:text-white">
                  51<span className="text-[#2d6a4f] dark:text-[#d6a757]">+</span>
                </div>
                <span className="mt-2 block text-sm font-bold text-[#566359] dark:text-white/70">
                  {t.home2.stat1Label}
                </span>
              </div>
              <div className="pt-7">
                <div className="text-5xl font-black text-[#102116] dark:text-white">
                  11<span className="text-[#d6a757]">+</span>
                </div>
                <span className="mt-2 block text-sm font-bold text-[#566359] dark:text-white/70">
                  {t.home2.stat2Label}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
