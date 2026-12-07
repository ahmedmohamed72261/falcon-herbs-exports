"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getLocalizedCertificates } from "@/features/certificates/data/certificates.data";
import { getLocalizedSpecialists } from "../data/home.data";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function ExpertsAndCertificatesSection() {
  const { language, t } = usePreferences();
  const specialists = getLocalizedSpecialists(language);
  const certificates = getLocalizedCertificates(language);

  return (
    <section className="relative overflow-hidden bg-[#102116] py-20 text-white lg:py-24 dark:bg-[#07110b]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(214,167,87,0.22),transparent_28rem),radial-gradient(circle_at_90%_55%,rgba(45,106,79,0.42),transparent_30rem)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          light
          subTitle={t.home2.divisionsSub}
          title={t.home2.divisionsTitle}
          description={t.home2.divisionsDesc}
        />

        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-3">
          {specialists.map((unit) => (
            <div
              key={unit.name}
              className="group overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:bg-white/15"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-[#08140d]">
                <Image
                  src={unit.specialtyImage}
                  alt={unit.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 text-center">
                <span className="text-xs font-bold uppercase tracking-wider text-[#f3d394]">
                  {unit.role}
                </span>
                <h4 className="mt-1.5 text-lg font-black text-white">
                  {unit.name}
                </h4>
              </div>
            </div>
          ))}
        </div>

        <div className="glass-panel-dark mt-14 rounded-[2rem] p-5 sm:mt-16 sm:p-8">
          <div className="flex flex-col items-center justify-between gap-4 border-b border-white/15 pb-6 text-center sm:flex-row sm:text-start">
            <div>
              <p className="font-script text-lg text-[#d6a757]">
                {t.home2.verifiedSafety}
              </p>
              <h3 className="text-2xl font-black text-white">
                {t.home2.officialCerts}
              </h3>
            </div>
            <Link href="/certificates" className="btn-primary">
              {t.home2.inspectCerts}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-5 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11">
            {certificates.map((cert) => (
              <Link
                key={cert.id}
                href="/certificates"
                title={`${cert.name} — ${cert.scope}`}
                className="group flex flex-col items-center text-center"
              >
                <div className="relative h-16 w-16 rounded-xl bg-white p-1 transition group-hover:scale-110">
                  <Image
                    src={cert.badgeSvg}
                    alt={cert.name}
                    fill
                    className="object-contain"
                  />
                </div>
                <span className="mt-1.5 text-[11px] font-bold text-white/90">
                  {cert.shortName}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
