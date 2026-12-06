"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, ArrowRight } from "lucide-react";
import { getLocalizedTeamMembers } from "../data/team.data";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function TeamShowcase() {
  const { language } = usePreferences();
  const members = getLocalizedTeamMembers(language);

  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => (
            <div
              key={member.id}
              className="glass-panel group rounded-[1.75rem] p-8 text-center transition-all duration-300 hover:-translate-y-1.5"
            >
              <div className="relative mx-auto mb-6 h-36 w-36 overflow-hidden rounded-full bg-[#eef4ed] ring-4 ring-[#d6a757]/25 transition group-hover:ring-[#d6a757]/60 dark:bg-white/10">
                <Image
                  src={member.specialtyImage}
                  alt={member.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <h3 className="text-2xl font-black text-[#102116] dark:text-[#f8f1dc]">
                {member.name}
              </h3>

              <span className="mt-3 inline-flex items-center rounded-full bg-[#2d6a4f]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#2d6a4f] dark:bg-[#d6a757]/15 dark:text-[#d6a757]">
                {member.position}
              </span>

              <p className="mt-4 min-h-[60px] text-sm leading-relaxed text-[#566359] dark:text-white/70">
                {member.bio}
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-[#102116]/10 pt-5 text-xs font-semibold text-[#566359] dark:border-white/10 dark:text-white/70">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#2d6a4f] dark:text-[#d6a757]" />
                  {member.region}
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${member.email}`}
                    aria-label={`Email ${member.name}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#102116]/5 text-[#102116] transition hover:bg-[#d6a757] dark:bg-white/10 dark:text-white dark:hover:text-[#102116]"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                  <Link
                    href="/contact"
                    aria-label="Request consultation"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2d6a4f]/10 text-[#2d6a4f] transition hover:bg-[#2d6a4f] hover:text-white dark:bg-[#d6a757]/15 dark:text-[#d6a757] dark:hover:bg-[#d6a757] dark:hover:text-[#102116]"
                  >
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
