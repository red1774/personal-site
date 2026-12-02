import React from "react";
import { SITE_CONTENT, type Locale } from "@/data/portfolio";
import SiteFrame from "./SiteFrame";

export default function ProjectsView({ locale }: { locale: Locale }) {
  const { projectsPage } = SITE_CONTENT[locale];

  return (
    <SiteFrame locale={locale} activePage="projects">
      <div className="space-y-10">
        {/* Clean Header */}
        <header className="space-y-1.5 border-b border-[#0D2130]/14 pb-6">
          <h1 className="font-editorial text-3xl font-normal text-[#0B1E2D]">
            {projectsPage.heading}
          </h1>
          <p className="text-sm text-[#23475F]">{projectsPage.subtitle}</p>
        </header>

        {/* Minimalist Project List with Fuller Narrative Descriptions */}
        <div className="divide-y divide-[#0D2130]/12">
          {projectsPage.items.map((proj) => (
            <article
              key={proj.title}
              className="space-y-3.5 py-9 first:pt-0 last:pb-0"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-editorial text-xl font-normal text-[#0B1E2D] sm:text-2xl">
                  {proj.title}
                </h2>
                <div className="flex items-center gap-2 font-mono text-xs text-[#23475F]">
                  {proj.note && (
                    <span className="rounded-full border border-[#0D2130]/16 bg-white/30 px-2.5 py-0.5 text-[11px] text-[#0D2130]">
                      {proj.note}
                    </span>
                  )}
                  {proj.period && <span>{proj.period}</span>}
                </div>
              </div>

              <div className="space-y-3 text-[15px] leading-7 text-[#10283B]">
                {proj.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {proj.href && proj.linkLabel && (
                <div className="pt-1">
                  <a
                    href={proj.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#0B1E2D] underline decoration-[#0D2130]/45 underline-offset-4 transition-opacity hover:opacity-75"
                  >
                    {proj.linkLabel}
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </SiteFrame>
  );
}
