"use client";

import Image from "next/image";
import Link from "next/link";
import { User, MessageSquare } from "lucide-react";
import { getLocalizedBlogPosts } from "@/features/blog/data/blog.data";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function BlogPreviewSection() {
  const { language, t } = usePreferences();
  const [featured, ...secondary] = getLocalizedBlogPosts(language);

  return (
    <section className="bg-[#fbfaf6] py-20 lg:py-24 dark:bg-[#0d1b12]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <article className="glass-panel group overflow-hidden rounded-[2rem] transition hover:-translate-y-1 lg:col-span-6">
            <Link
              href="/blog"
              className="relative block h-72 w-full overflow-hidden sm:h-80"
            >
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute bottom-4 start-4 rounded-xl bg-[#d6a757] px-4 py-2 text-center text-[#102116] shadow-md">
                <strong className="block text-xl font-black leading-none">
                  {featured.day}
                </strong>
                <span className="text-[11px] font-bold uppercase">
                  {featured.monthYear}
                </span>
              </div>
            </Link>
            <div className="p-7">
              <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-[#566359] dark:text-white/65">
                <span className="flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-[#2d6a4f] dark:text-[#d6a757]" />
                  {featured.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <MessageSquare className="h-3.5 w-3.5 text-[#2d6a4f] dark:text-[#d6a757]" />
                  {featured.commentsCount} {t.blogUI.commentsLabel}
                </span>
              </div>
              <h4 className="mt-3 text-xl font-black leading-snug text-[#102116] transition group-hover:text-[#2d6a4f] dark:text-[#f8f1dc] dark:group-hover:text-[#d6a757]">
                <Link href="/blog">{featured.title}</Link>
              </h4>
            </div>
          </article>

          {secondary.map((post) => (
            <article
              key={post.slug}
              className="glass-panel group overflow-hidden rounded-[2rem] transition hover:-translate-y-1 md:col-span-6 lg:col-span-3"
            >
              <Link
                href="/blog"
                className="relative block h-72 w-full overflow-hidden sm:h-80"
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute bottom-4 start-4 rounded-xl bg-[#d6a757] px-3.5 py-2 text-center text-[#102116] shadow-md">
                  <strong className="block text-lg font-black leading-none">
                    {post.day}
                  </strong>
                  <span className="text-[10px] font-bold uppercase">
                    {post.monthYear}
                  </span>
                </div>
              </Link>
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#566359] dark:text-white/65">
                  <span className="flex items-center gap-1">
                    <User className="h-3.5 w-3.5 text-[#2d6a4f] dark:text-[#d6a757]" />
                    {post.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageSquare className="h-3.5 w-3.5 text-[#2d6a4f] dark:text-[#d6a757]" />
                    {post.commentsCount}
                  </span>
                </div>
                <h4 className="mt-3 text-base font-black leading-snug text-[#102116] transition group-hover:text-[#2d6a4f] dark:text-[#f8f1dc] dark:group-hover:text-[#d6a757]">
                  <Link href="/blog">{post.title}</Link>
                </h4>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
