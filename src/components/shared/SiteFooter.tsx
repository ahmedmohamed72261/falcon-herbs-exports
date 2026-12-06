"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Home, Mail, Phone, ArrowRight, CheckCircle2 } from "lucide-react";
import { COMPANY_INFO } from "@/lib/company";
import { BLOG_POSTS } from "@/features/blog/data/blog.data";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function SiteFooter() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { t } = usePreferences();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail("");
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[#08140d] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(214,167,87,0.22),transparent_28rem),radial-gradient(circle_at_78%_0%,rgba(45,106,79,0.34),transparent_30rem)]" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="relative h-14 w-24 overflow-hidden rounded-lg bg-white p-1">
                <Image
                  src="/images/falcon-herbs-logo.jpg"
                  alt="Falcon Herbs Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white">
                  {t.brandName}
                </h3>
                <p className="font-script text-sm text-[#d6a757]">
                  {t.brandTagline}
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-white/65">
              {t.footer.aboutText}
            </p>
            <form onSubmit={handleSubscribe} className="mt-6 flex">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder={t.footer.emailPlaceholder}
                className="w-full rounded-s-full border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#d6a757] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 rounded-e-full bg-[#d6a757] px-5 py-3 text-sm font-black text-[#102116] transition hover:bg-[#e3bd72]"
              >
                {t.footer.go}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#d6a757]">
                <CheckCircle2 className="h-4 w-4" />
                {t.footer.subscribed}
              </p>
            )}
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-black uppercase tracking-[0.18em] text-white">
              {t.footer.explore}
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              <li>
                <Link href="/about" className="transition hover:text-[#d6a757]">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/team" className="transition hover:text-[#d6a757]">
                  {t.nav.team}
                </Link>
              </li>
              <li>
                <Link href="/products" className="transition hover:text-[#d6a757]">
                  {t.nav.products}
                </Link>
              </li>
              <li>
                <Link href="/catalog" className="transition hover:text-[#d6a757]">
                  {t.nav.catalog}
                </Link>
              </li>
              <li>
                <Link href="/export" className="transition hover:text-[#d6a757]">
                  {t.nav.export}
                </Link>
              </li>
              <li>
                <Link href="/certificates" className="transition hover:text-[#d6a757]">
                  {t.nav.certificates}
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-[#d6a757]">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-[#d6a757]">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-sm font-black uppercase tracking-[0.18em] text-white">
              {t.footer.recentInsights}
            </h4>
            <ul className="mt-5 space-y-4">
              {BLOG_POSTS.slice(0, 2).map((post) => (
                <li key={post.slug} className="flex items-center gap-3">
                  <Link
                    href="/blog"
                    className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-white/10"
                  >
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover"
                    />
                  </Link>
                  <div>
                    <span className="block text-xs font-semibold text-[#d6a757]">
                      {post.day} {post.monthYear}
                    </span>
                    <Link
                      href="/blog"
                      className="mt-1 line-clamp-2 text-sm font-semibold text-white/85 transition hover:text-[#d6a757]"
                    >
                      {post.title}
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-sm font-black uppercase tracking-[0.18em] text-white">
              {t.footer.contactInfo}
            </h4>
            <ul className="mt-5 space-y-4 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#d6a757]">
                  <Home className="h-4 w-4" />
                </span>
                <div>
                  <strong className="block text-white">{t.footer.facility}</strong>
                  {COMPANY_INFO.address}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#d6a757]">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <strong className="block text-white">{t.footer.email}</strong>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="transition hover:text-[#d6a757]"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#d6a757]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <strong className="block text-white">{t.footer.phone}</strong>
                  <a
                    href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                    className="transition hover:text-[#d6a757]"
                    dir="ltr"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {t.brandName} ({COMPANY_INFO.website}).{" "}
            {t.footer.rights}
          </p>
          <div className="flex items-center gap-6">
            <Link href="/certificates" className="hover:text-[#d6a757]">
              {t.footer.qualityPolicy}
            </Link>
            <Link href="/catalog" className="hover:text-[#d6a757]">
              {t.footer.exportCatalog}
            </Link>
            <Link href="/contact" className="hover:text-[#d6a757]">
              {t.footer.support}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
