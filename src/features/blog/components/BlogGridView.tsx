"use client";

import Image from "next/image";
import { User, MessageSquare } from "lucide-react";
import { getLocalizedBlogPosts } from "../data/blog.data";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function BlogGridView() {
  const { language, t } = usePreferences();
  const posts = getLocalizedBlogPosts(language);

  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="glass-panel overflow-hidden rounded-[2rem] transition hover:-translate-y-1.5"
            >
              <div className="relative h-64 w-full bg-[#eef4ed] dark:bg-[#08140d]">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-4 start-4 rounded-xl bg-[#d6a757] px-4 py-2 text-center text-[#102116]">
                  <strong className="block text-lg font-black leading-none">
                    {post.day}
                  </strong>
                  <span className="text-[11px] font-bold uppercase">
                    {post.monthYear}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs font-semibold text-[#566359] dark:text-white/65">
                  <span className="flex items-center gap-1">
                    <User className="h-3.5 w-3.5 text-[#2d6a4f] dark:text-[#d6a757]" />
                    {post.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageSquare className="h-3.5 w-3.5 text-[#2d6a4f] dark:text-[#d6a757]" />
                    {post.commentsCount} {t.blogUI.commentsLabel}
                  </span>
                </div>
                <h2 className="mt-3 text-xl font-black leading-snug text-[#102116] dark:text-[#f8f1dc]">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#566359] dark:text-white/70">
                  {post.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
