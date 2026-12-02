import React from "react";
import { SITE_CONTENT, type Locale } from "@/data/portfolio";
import SiteFrame from "./SiteFrame";

export default function AboutView({ locale }: { locale: Locale }) {
  const { aboutPage } = SITE_CONTENT[locale];

  return (
    <SiteFrame locale={locale} activePage="about">
      <div className="max-w-2xl space-y-6">
        <div className="space-y-2">
          <h1 className="font-editorial text-4xl font-normal tracking-tight text-[#0B1E2D] sm:text-5xl">
            {aboutPage.name}
          </h1>
          <p className="font-mono text-xs tracking-wide text-[#1E425B] sm:text-sm">
            {aboutPage.roleLine}
          </p>
        </div>

        <div className="space-y-4 text-[15px] leading-8 text-[#10283B] sm:text-base sm:leading-8">
          {aboutPage.introParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 font-mono text-xs text-[#1E425B]">
          <span>{aboutPage.location}</span>
          <span aria-hidden="true" className="opacity-40">
            ·
          </span>
          <a
            href={`mailto:${aboutPage.email}`}
            className="underline decoration-[#1E425B]/40 underline-offset-4 transition-opacity hover:opacity-75"
          >
            {aboutPage.email}
          </a>
          <span aria-hidden="true" className="opacity-40">
            ·
          </span>
          <a
            href={`tel:${aboutPage.phone.replace(/\s+/g, "")}`}
            className="transition-opacity hover:opacity-75"
          >
            {aboutPage.phone}
          </a>
        </div>
      </div>
    </SiteFrame>
  );
}
