"use client";

import { useState } from "react";
import { Headphones, CheckCircle2 } from "lucide-react";
import { COMPANY_INFO } from "@/lib/company";
import { getLocalizedProcessTabs } from "../data/home.data";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function OrderProcessTabs() {
  const { language, t } = usePreferences();
  const tabs = getLocalizedProcessTabs(language);
  const [activeTabId, setActiveTabId] = useState(tabs[0].id);
  const current = tabs.find((tab) => tab.id === activeTabId) ?? tabs[0];

  return (
    <section className="bg-[#fbfaf6] py-20 lg:py-24 dark:bg-[#0d1b12]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">{t.home2.orderSub}</span>
            <h2 className="mt-4 text-3xl font-black leading-tight text-[#102116] sm:text-4xl dark:text-[#f8f1dc]">
              {t.home2.orderTitle}
            </h2>

            <div className="glass-panel mt-9 inline-flex items-center gap-4 rounded-[1.75rem] px-6 py-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#102116] text-[#d6a757] dark:bg-[#d6a757] dark:text-[#102116]">
                <Headphones className="h-6 w-6" />
              </div>
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-[#566359] dark:text-white/65">
                  {t.home2.quickSupport}
                </span>
                <h4 className="mt-0.5 text-xl font-black text-[#102116] dark:text-[#f8f1dc]">
                  <a
                    href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                    className="hover:text-[#2d6a4f] dark:hover:text-[#d6a757]"
                    dir="ltr"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </h4>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="glass-panel grid grid-cols-1 gap-6 rounded-[2rem] p-6 sm:p-8 md:grid-cols-12">
              <div className="flex flex-col gap-3 md:col-span-5">
                {tabs.map((tab) => {
                  const active = tab.id === activeTabId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTabId(tab.id)}
                      className={`rounded-2xl p-5 text-start transition ${active
                          ? "bg-[#102116] text-white shadow-lg dark:bg-[#d6a757] dark:text-[#102116]"
                          : "border border-[#102116]/10 bg-white/70 text-[#102116] hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-[#f8f1dc] dark:hover:bg-white/15"
                        }`}
                    >
                      <span
                        className={`block text-xs font-bold uppercase tracking-wider ${active
                            ? "text-[#d6a757] dark:text-[#102116]/75"
                            : "text-[#2d6a4f] dark:text-[#d6a757]"
                          }`}
                      >
                        {tab.stepLabel}
                      </span>
                      <strong className="mt-1 block text-base font-black">
                        {tab.tabTitle}
                      </strong>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col justify-center rounded-2xl border border-[#102116]/10 bg-white/80 p-6 md:col-span-7 dark:border-white/12 dark:bg-white/[0.06]">
                <h3 className="text-2xl font-black text-[#102116] dark:text-[#f8f1dc]">
                  {current.heading}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#566359] dark:text-white/70">
                  {current.description}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {current.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm font-semibold text-[#102116] dark:text-[#f8f1dc]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2d6a4f] dark:text-[#d6a757]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
