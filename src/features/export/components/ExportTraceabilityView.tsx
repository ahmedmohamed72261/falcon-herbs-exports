"use client";

import Image from "next/image";
import Link from "next/link";
import { Shield, Package, Globe, Award, CheckCircle2, ArrowRight } from "lucide-react";
import { getLocalizedExportData } from "../data/export.data";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function ExportTraceabilityView() {
  const { language, t } = usePreferences();
  const { intro, steps, containers, gallery } = getLocalizedExportData(language);

  return (
    <>
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2d6a4f] text-white shadow-md">
                  <Shield className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#2d6a4f] dark:text-[#d6a757]">
                    {t.exportUI.section01}
                  </span>
                  <h2 className="text-2xl font-black text-[#102116] sm:text-3xl dark:text-[#f8f1dc]">
                    {t.exportUI.anatomyTitle}
                  </h2>
                </div>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-4">
                {intro.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="glass-panel rounded-2xl p-4 text-center"
                  >
                    <div className="text-2xl font-black text-[#2d6a4f] sm:text-3xl dark:text-[#d6a757]">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-[11px] font-bold text-[#566359] dark:text-white/70">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-panel rounded-[2rem] p-8 lg:col-span-7 lg:p-10">
              <h3 className="text-2xl font-black text-[#102116] dark:text-[#f8f1dc]">
                {intro.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#566359] dark:text-white/75">
                {intro.lead}
              </p>
              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {t.exportUI.traceBullets.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 text-sm font-bold text-[#102116] dark:text-[#f8f1dc]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2d6a4f] dark:text-[#d6a757]" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0e2916] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d6a757]/35 bg-[#d6a757]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#f3d394]">
              <Package className="h-3.5 w-3.5" />
              {t.exportUI.chainBadge}
            </span>
            <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">
              {t.exportUI.chainTitle}
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
            {steps.map((stage) => (
              <div
                key={stage.step}
                className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-md transition hover:-translate-y-1 hover:border-[#d6a757]/60"
              >
                <span className="inline-block rounded-full bg-[#d6a757] px-3 py-1 text-xs font-black text-[#102116]">
                  {t.exportUI.stepPrefix} {stage.step}
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-white">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="eyebrow">
              <Globe className="h-3.5 w-3.5" />
              {t.exportUI.logisticsBadge}
            </span>
            <h2 className="mt-4 text-3xl font-black text-[#102116] sm:text-4xl dark:text-[#f8f1dc]">
              {t.exportUI.logisticsTitle}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {containers.map((spec) => (
              <div key={spec.type} className="glass-panel rounded-[2rem] p-8">
                <h3 className="text-xl font-black text-[#2d6a4f] dark:text-[#d6a757]">
                  {spec.type}
                </h3>
                <div className="mt-5 space-y-3 border-t border-[#102116]/10 pt-5 text-sm dark:border-white/10">
                  <div>
                    <span className="block text-xs font-bold uppercase text-[#566359] dark:text-white/60">
                      {t.exportUI.herbsLoadLabel}
                    </span>
                    <strong className="text-[#102116] dark:text-[#f8f1dc]">
                      {spec.capacityHerbs}
                    </strong>
                  </div>
                  <div>
                    <span className="block text-xs font-bold uppercase text-[#566359] dark:text-white/60">
                      {t.exportUI.seedsLoadLabel}
                    </span>
                    <strong className="text-[#102116] dark:text-[#f8f1dc]">
                      {spec.capacitySeeds}
                    </strong>
                  </div>
                  <div>
                    <span className="block text-xs font-bold uppercase text-[#566359] dark:text-white/60">
                      {t.exportUI.packagingOptionsLabel}
                    </span>
                    <strong className="text-[#102116] dark:text-[#f8f1dc]">
                      {spec.packaging}
                    </strong>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
            {gallery.map((item) => (
              <div
                key={item.label}
                className="group relative aspect-square overflow-hidden rounded-2xl bg-[#08140d] shadow-md"
              >
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08140d]/90 via-transparent to-transparent" />
                <span className="absolute bottom-3 start-3 end-3 text-xs font-extrabold text-white">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/contact" className="btn-primary">
              <Award className="h-4 w-4" />
              {t.exportUI.requestProformaBtn}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
