"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ShieldCheck, ZoomIn } from "lucide-react";
import { getLocalizedCertificates } from "../data/certificates.data";
import type { Certificate } from "../types/certificate.types";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function CertificatesShowcase() {
  const [selected, setSelected] = useState<Certificate | null>(null);
  const { language, t } = usePreferences();
  const certificates = getLocalizedCertificates(language);

  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="glass-panel flex flex-col rounded-[1.75rem] p-6 transition hover:-translate-y-1"
            >
              <div className="relative mx-auto h-44 w-44 rounded-2xl bg-white p-2">
                <Image
                  src={cert.badgeSvg}
                  alt={cert.name}
                  fill
                  className="object-contain p-1"
                />
              </div>
              <div className="mt-5 flex-1 text-center">
                <h3 className="text-lg font-black text-[#102116] dark:text-[#f8f1dc]">
                  {cert.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#566359] dark:text-white/70">
                  {cert.scope}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(cert)}
                className="btn-primary mt-5 w-full"
              >
                <ZoomIn className="h-4 w-4" />
                {t.certificatesUI.inspectBtn}
              </button>
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-auto rounded-3xl border border-[#102116]/10 bg-white p-6 shadow-2xl dark:border-white/15 dark:bg-[#0e2916]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#102116]/10 pb-4 dark:border-white/15">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#2d6a4f] dark:text-[#d6a757]" />
                <h4 className="text-lg font-black text-[#102116] dark:text-white">
                  {selected.name}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={t.certificatesUI.closeLabel}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eef4ed] text-[#102116] hover:bg-[#d6a757] dark:bg-white/10 dark:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative mt-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-white">
              <Image
                src={selected.certificateImage}
                alt={selected.name}
                fill
                className="object-contain"
              />
            </div>
            <p className="mt-4 text-sm text-[#566359] dark:text-white/75">
              {selected.scope}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
