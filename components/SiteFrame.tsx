import React from "react";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONTENT, type Locale, type PageKey } from "@/data/portfolio";

interface SiteFrameProps {
  locale: Locale;
  activePage: PageKey;
  children: React.ReactNode;
}

function buildHref(locale: Locale, page: PageKey): string {
  const base = `/${locale}`;
  if (page === "about") return base;
  return `${base}/${page}`;
}

export default function SiteFrame({
  locale,
  activePage,
  children,
}: SiteFrameProps) {
  const content = SITE_CONTENT[locale];
  const otherLocale: Locale = locale === "zh" ? "en" : "zh";
  const isAbout = activePage === "about";

  const navItems: { key: PageKey; label: string }[] = [
    { key: "about", label: content.nav.about },
    { key: "resume", label: content.nav.resume },
    { key: "projects", label: content.nav.projects },
  ];

  return (
    <div className="relative min-h-screen flex flex-col text-[#0D2130] selection:bg-[#3A6583] selection:text-white">
      {/* Enlarged, Blurred 35mm Ocean Film Full-Screen Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <Image
          src="/ocean-hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className={`object-cover object-center transition-all duration-700 ${
            isAbout ? "scale-112 blur-[10px]" : "scale-115 blur-[16px]"
          }`}
        />

        {/* Luminous Light Sea-Blue Analog Film Wash */}
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            isAbout
              ? "bg-gradient-to-b from-[#D4E6F2]/62 via-[#BCD6E7]/58 to-[#9BC0D7]/66"
              : "bg-gradient-to-b from-[#DCEAF4]/76 via-[#C9DFEE]/74 to-[#B5D1E4]/78"
          }`}
        />

        {/* Tactile 35mm Silver-Halide Film Grain */}
        <div className="absolute inset-0 film-grain opacity-30 mix-blend-overlay" />
      </div>

      {/* Minimalist Top Bar */}
      <header className="relative z-20 w-full border-b border-[#0D2130]/10 backdrop-blur-[2px]">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <Link
            href={buildHref(locale, "about")}
            className="font-editorial text-lg tracking-normal text-[#0D2130]"
          >
            Reid Feng
          </Link>

          <div className="flex items-center gap-6 text-sm">
            <nav className="flex items-center gap-5">
              {navItems.map((item) => {
                const isActive = item.key === activePage;
                return (
                  <Link
                    key={item.key}
                    href={buildHref(locale, item.key)}
                    className={`py-0.5 transition-opacity ${
                      isActive
                        ? "border-b border-[#0D2130] font-medium text-[#0D2130]"
                        : "text-[#1E3F56]/85 hover:opacity-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <span className="h-3.5 w-px bg-[#0D2130]/16" aria-hidden="true" />

            <Link
              href={buildHref(otherLocale, activePage)}
              className="rounded-full border border-[#0D2130]/20 bg-white/32 px-3 py-0.5 font-mono text-xs text-[#0D2130] backdrop-blur-xs transition hover:bg-white/50"
            >
              {locale === "zh" ? "EN" : "中文"}
            </Link>
          </div>
        </div>
      </header>

      {/* Foreground Content Directly Over the Blurred Ocean Photograph */}
      <main
        className={`relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 ${
          isAbout ? "justify-center py-14 sm:py-20" : "py-12 pb-20 sm:py-16"
        }`}
      >
        {children}
      </main>
    </div>
  );
}
