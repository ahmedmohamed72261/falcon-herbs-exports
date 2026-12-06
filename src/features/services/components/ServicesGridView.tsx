"use client";

import Link from "next/link";
import {
  Sprout,
  Sparkles,
  ShieldCheck,
  PackageCheck,
  FlaskConical,
  Ship,
} from "lucide-react";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

const ICONS = [
  Sprout,
  Sparkles,
  ShieldCheck,
  FlaskConical,
  PackageCheck,
  Ship,
];

export function ServicesGridView() {
  const { t } = usePreferences();

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {t.servicesUI.items.map((service, idx) => {
            const Icon = ICONS[idx] ?? Sprout;
            return (
              <div
                key={service.title}
                className="glass-panel rounded-[2rem] p-8 transition hover:-translate-y-1.5"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#102116] text-[#d6a757] shadow-sm dark:bg-[#d6a757] dark:text-[#102116]">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-6 text-xl font-black text-[#102116] dark:text-[#f8f1dc]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#566359] dark:text-white/70">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
        <div className="mt-12 text-center">
          <Link href="/products" className="btn-primary">
            {t.servicesUI.ctaButton}
          </Link>
        </div>
      </div>
    </section>
  );
}
