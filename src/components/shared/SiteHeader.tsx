"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  Clock,
  ChevronDown,
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-react";
import { COMPANY_INFO } from "@/lib/company";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";
import {
  LanguageDropdown,
  MobileLanguagePills,
} from "@/components/shared/LanguageSwitcher";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);
  const { language, theme, toggleTheme, t } = usePreferences();

  const navItems = [
    { label: t.nav.home, href: "/" },
    {
      label: t.nav.company,
      href: "/about",
      children: [
        { label: t.nav.about, href: "/about" },
        { label: t.nav.team, href: "/team" },
        { label: t.nav.export, href: "/export" },
        { label: t.nav.certificates, href: "/certificates" },
        { label: t.nav.contact, href: "/contact" },
      ],
    },
    {
      label: t.nav.products,
      href: "/products",
      children: [
        { label: t.nav.allProducts, href: "/products" },
        { label: t.nav.catalog, href: "/catalog" },
        { label: t.nav.herbs, href: "/products?category=herbs" },
        { label: t.nav.spices, href: "/products?category=spices" },
        { label: t.nav.seeds, href: "/products?category=seeds" },
        { label: t.nav.driedFlowers, href: "/products?category=dried-flowers" },
        { label: t.nav.botanicals, href: "/products?category=botanicals" },
      ],
    },
    { label: t.nav.exportShort, href: "/export" },
    { label: t.nav.services, href: "/services" },
    { label: t.nav.certificatesShort, href: "/certificates" },
    { label: t.nav.blog, href: "/blog" },
  ];

  return (
    <>
      <div className="border-b border-white/10 bg-[#12180e] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-1.5 text-[10px] min-[380px]:text-[11px] sm:gap-4 sm:px-6 sm:py-2 sm:text-xs lg:px-8">
          <a
            href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
            className="inline-flex shrink-0 items-center gap-1 font-bold text-white/90 transition hover:text-[#e0b455]"
            dir="ltr"
          >
            <Phone className="h-3 w-3 text-[#c89b3c] sm:h-3.5 sm:w-3.5" />
            <span>{COMPANY_INFO.phone}</span>
          </a>

          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="inline-flex min-w-0 items-center gap-1 truncate font-semibold text-white/85 transition hover:text-[#e0b455]"
            >
              <Mail className="h-3 w-3 shrink-0 text-[#c89b3c] sm:h-3.5 sm:w-3.5" />
              <span className="truncate">{COMPANY_INFO.email}</span>
            </a>
            <span className="hidden h-3.5 w-px bg-white/15 md:inline-block" />
            <div className="hidden items-center gap-1.5 text-white/75 md:flex">
              <Clock className="h-3.5 w-3.5 text-[#c89b3c]" />
              <span>{t.hoursValue}</span>
            </div>
          </div>
        </div>
      </div>

      <header className="pointer-events-none sticky top-0 z-50 mx-auto max-w-7xl px-2.5 pt-2 sm:px-6 sm:pt-2.5 lg:px-8">
        <nav className="pointer-events-auto relative rounded-full border border-white/75 bg-white/75 px-3 py-2 shadow-[0_14px_45px_rgba(18,24,14,0.1)] backdrop-blur-2xl transition-colors dark:border-white/15 dark:bg-[#192112]/82 dark:shadow-[0_18px_50px_rgba(0,0,0,0.48)] sm:px-6 sm:py-2.5">
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-2.5">
              <div className="relative h-8 w-11 shrink-0 overflow-hidden rounded-full bg-white p-0.5 ring-2 ring-[#c89b3c]/60 sm:h-10 sm:w-14">
                <Image
                  src="/images/falcon-herbs-logo.jpg"
                  alt="Falcon Herbs Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="min-w-0 text-start">
                <span className="block truncate whitespace-nowrap text-xs font-black tracking-tight text-ink min-[380px]:text-sm sm:text-base dark:text-white">
                  {t.brandName}
                </span>
                <span className="hidden whitespace-nowrap font-script text-[11px] text-[#4c7c29] sm:block dark:text-[#e0b455]">
                  {t.brandTagline}
                </span>
              </div>
            </Link>

            <ul className="hidden min-w-0 items-center gap-4 lg:flex xl:gap-6">
              {navItems.map((item) => (
                <li key={item.href + item.label} className="group relative shrink-0">
                  <Link
                    href={item.href}
                    className="flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-sm font-bold text-ink transition hover:bg-[#4c7c29]/10 hover:text-[#4c7c29] dark:text-white/90 dark:hover:bg-white/10 dark:hover:text-[#e0b455]"
                  >
                    <span>{item.label}</span>
                    {item.children && (
                      <ChevronDown className="h-3.5 w-3.5 shrink-0 text-body transition-transform group-hover:rotate-180 dark:text-white/60" />
                    )}
                  </Link>
                  {item.children && (
                    <div
                      className={`invisible absolute top-full z-50 mt-2 w-60 translate-y-2 rounded-2xl border border-black/10 bg-white/95 p-2 opacity-0 shadow-2xl backdrop-blur-2xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 dark:border-white/15 dark:bg-[#192112]/95 ${language === "ar" ? "right-0" : "left-0"
                        }`}
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block rounded-xl px-3.5 py-2 text-sm font-semibold text-ink transition hover:bg-[#f3f1e7] hover:text-[#4c7c29] dark:text-white/85 dark:hover:bg-white/10 dark:hover:text-[#e0b455]"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>

            <div className="hidden shrink-0 items-center gap-2 lg:flex">
              <LanguageDropdown />
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle light or dark mode"
                title={theme === "light" ? t.controls.darkMode : t.controls.lightMode}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-white/75 text-ink transition hover:border-[#c89b3c] hover:bg-[#c89b3c] hover:text-[#071717] dark:border-white/15 dark:bg-white/10 dark:text-[#e0b455]"
              >
                {theme === "light" ? (
                  <Moon className="h-4 w-4" />
                ) : (
                  <Sun className="h-4 w-4" />
                )}
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full bg-[#4c7c29] px-4 py-2 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#3b611e] dark:bg-[#c89b3c] dark:text-[#12180e] dark:hover:bg-[#e0b455]"
              >
                {t.getQuote}
              </Link>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
              <LanguageDropdown />
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 bg-white/60 text-ink sm:h-9 sm:w-9 dark:border-white/20 dark:bg-white/10 dark:text-white"
              >
                {theme === "light" ? (
                  <Moon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                ) : (
                  <Sun className="h-3.5 w-3.5 text-[#e0b455] sm:h-4 sm:w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 bg-white/60 text-ink sm:h-9 sm:w-9 dark:border-white/20 dark:bg-white/10 dark:text-white"
                aria-label="Toggle navigation menu"
              >
                {mobileOpen ? (
                  <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                ) : (
                  <Menu className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                )}
              </button>
            </div>
          </div>

          {mobileOpen && (
            <div className="absolute inset-x-0 top-full z-50 mt-2 max-h-[calc(100vh-6.5rem)] overflow-y-auto rounded-3xl border border-white/20 bg-[#151d10]/95 p-4 text-white shadow-2xl backdrop-blur-2xl sm:p-5 lg:hidden">
              <div className="space-y-1">
                {navItems.map((item) => {
                  const hasChildren = Boolean(item.children?.length);
                  const isExpanded = expandedGroup === item.label;

                  if (!hasChildren) {
                    return (
                      <Link
                        key={item.href + item.label}
                        href={item.href}
                        onClick={() => {
                          setMobileOpen(false);
                          setExpandedGroup(null);
                        }}
                        className="block rounded-xl px-3.5 py-2.5 text-sm font-bold text-white transition hover:bg-white/10 hover:text-[#e0b455]"
                      >
                        {item.label}
                      </Link>
                    );
                  }

                  return (
                    <div
                      key={item.href + item.label}
                      className="rounded-2xl transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 rounded-xl px-3.5 py-1.5 hover:bg-white/10">
                        <Link
                          href={item.href}
                          onClick={() => {
                            setMobileOpen(false);
                            setExpandedGroup(null);
                          }}
                          className="flex-1 py-1 text-sm font-bold text-white transition hover:text-[#e0b455]"
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedGroup(isExpanded ? null : item.label)
                          }
                          aria-expanded={isExpanded}
                          aria-label={`Toggle ${item.label} submenu`}
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition ${
                            isExpanded
                              ? "border-[#c89b3c] bg-[#c89b3c]/20 text-[#e0b455]"
                              : "border-white/15 bg-white/5 text-white/80 hover:border-white/30"
                          }`}
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>

                      {isExpanded && item.children && (
                        <div className="mt-1 space-y-0.5 rounded-2xl border border-white/10 bg-white/[0.05] p-2">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => {
                                setMobileOpen(false);
                                setExpandedGroup(null);
                              }}
                              className="block rounded-xl px-3 py-2 text-xs font-semibold text-white/85 transition hover:bg-white/10 hover:text-[#e0b455]"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <Link
                href="/contact"
                onClick={() => {
                  setMobileOpen(false);
                  setExpandedGroup(null);
                }}
                className="mt-4 flex w-full items-center justify-center rounded-full bg-[#c89b3c] px-5 py-2.5 text-xs font-black text-[#12180e] shadow-lg transition hover:bg-[#e0b455]"
              >
                {t.getQuote}
              </Link>

              <MobileLanguagePills />
            </div>
          )}
        </nav>
      </header>
    </>
  );
}
