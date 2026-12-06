import type { ReactNode } from "react";

interface SectionHeadingProps {
  subTitle: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  rightSlot?: ReactNode;
}

export function SectionHeading({
  subTitle,
  title,
  description,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "text-left"}>
      <span
        className={
          light
            ? "inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#f3d394]"
            : "eyebrow"
        }
      >
        {subTitle}
      </span>
      <h2
        className={`mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-[42px] ${
          light ? "text-white" : "text-[#102116] dark:text-[#f8f1dc]"
        }`}
      >
        {title}
      </h2>
      {centered && (
        <div className="mx-auto mt-4 flex items-center justify-center gap-1.5">
          <span className="h-0.5 w-8 rounded-full bg-[#2d6a4f] dark:bg-[#d6a757]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#d6a757]" />
          <span className="h-0.5 w-8 rounded-full bg-[#2d6a4f] dark:bg-[#d6a757]" />
        </div>
      )}
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            light ? "text-white/70" : "text-[#566359] dark:text-white/70"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
