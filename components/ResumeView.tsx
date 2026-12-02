import React from "react";
import { SITE_CONTENT, type Locale } from "@/data/portfolio";
import SiteFrame from "./SiteFrame";

export default function ResumeView({ locale }: { locale: Locale }) {
  const { resumePage } = SITE_CONTENT[locale];

  const pdfButtons =
    locale === "zh"
      ? [
          { label: resumePage.downloadZhPdf, href: "/Reid-Feng-Resume-ZH.pdf" },
          { label: resumePage.downloadEnPdf, href: "/Reid-Feng-Resume-EN.pdf" },
        ]
      : [
          { label: resumePage.downloadEnPdf, href: "/Reid-Feng-Resume-EN.pdf" },
          { label: resumePage.downloadZhPdf, href: "/Reid-Feng-Resume-ZH.pdf" },
        ];

  return (
    <SiteFrame locale={locale} activePage="resume">
      <article className="space-y-9">
        {/* Top Header + Dual Language PDF Download Buttons */}
        <header className="flex flex-col justify-between gap-4 border-b border-[#0D2130]/14 pb-6 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <h1 className="font-editorial text-3xl font-normal text-[#0B1E2D]">
              {resumePage.heading}
            </h1>
            <p className="font-mono text-xs text-[#23475F]">
              {resumePage.contactLine}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {pdfButtons.map((btn) => (
              <a
                key={btn.href}
                href={btn.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0D2130]/20 bg-white/35 px-3.5 py-1.5 font-mono text-xs text-[#0D2130] backdrop-blur-xs transition hover:bg-white/55"
              >
                <span>{btn.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </header>

        {/* 1. Summary */}
        <section className="space-y-2.5">
          <h2 className="font-mono text-xs font-semibold tracking-widest text-[#23475F] uppercase">
            {resumePage.summarySection.title}
          </h2>
          <p className="text-[15px] leading-7 text-[#10283B]">
            {resumePage.summarySection.text}
          </p>
        </section>

        {/* 2. Featured Project */}
        <section className="space-y-3 border-t border-[#0D2130]/12 pt-7">
          <h2 className="font-mono text-xs font-semibold tracking-widest text-[#23475F] uppercase">
            {resumePage.featuredProjectSection.title}
          </h2>
          <div className="space-y-1">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-semibold text-[#0B1E2D]">
                {resumePage.featuredProjectSection.name}
              </h3>
              <span className="font-mono text-xs text-[#23475F]">
                {resumePage.featuredProjectSection.role}
              </span>
            </div>
            <p className="font-mono text-xs text-[#2E526B]">
              {resumePage.featuredProjectSection.tech}
            </p>
          </div>
          <ul className="list-disc space-y-2 pl-5 text-[15px] leading-7 text-[#10283B] marker:text-[#2E526B]">
            {resumePage.featuredProjectSection.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </section>

        {/* 3. Professional Experience */}
        <section className="space-y-3 border-t border-[#0D2130]/12 pt-7">
          <h2 className="font-mono text-xs font-semibold tracking-widest text-[#23475F] uppercase">
            {resumePage.experienceSection.title}
          </h2>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-base font-semibold text-[#0B1E2D]">
              {resumePage.experienceSection.company} ·{" "}
              <span className="font-normal text-[#1B3B52]">
                {resumePage.experienceSection.role}
              </span>
            </h3>
            <span className="font-mono text-xs text-[#2E526B]">
              {resumePage.experienceSection.period} ·{" "}
              {resumePage.experienceSection.location}
            </span>
          </div>
          <ul className="list-disc space-y-2 pl-5 text-[15px] leading-7 text-[#10283B] marker:text-[#2E526B]">
            {resumePage.experienceSection.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </section>

        {/* 4. Technical Skills */}
        <section className="space-y-3 border-t border-[#0D2130]/12 pt-7">
          <h2 className="font-mono text-xs font-semibold tracking-widest text-[#23475F] uppercase">
            {resumePage.skillsSection.title}
          </h2>
          <dl className="space-y-2 text-[15px] leading-7">
            {resumePage.skillsSection.rows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 gap-0.5 sm:grid-cols-12 sm:gap-4"
              >
                <dt className="font-semibold text-[#0B1E2D] sm:col-span-3">
                  {row.label}
                </dt>
                <dd className="text-[#10283B] sm:col-span-9">{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 5. Selected Engineering Projects */}
        <section className="space-y-5 border-t border-[#0D2130]/12 pt-7">
          <h2 className="font-mono text-xs font-semibold tracking-widest text-[#23475F] uppercase">
            {resumePage.engineeringSection.title}
          </h2>
          <div className="space-y-5">
            {resumePage.engineeringSection.items.map((item) => (
              <div key={item.name} className="space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[15px] font-semibold text-[#0B1E2D]">
                    {item.name}{" "}
                    <span className="font-normal text-[#23475F]">
                      | {item.meta}
                    </span>
                  </h3>
                  <span className="font-mono text-xs text-[#2E526B]">
                    {item.period}
                  </span>
                </div>
                <p className="text-[15px] leading-7 text-[#10283B]">
                  {item.bullet}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Education */}
        <section className="space-y-2 border-t border-[#0D2130]/12 pt-7">
          <h2 className="font-mono text-xs font-semibold tracking-widest text-[#23475F] uppercase">
            {resumePage.educationSection.title}
          </h2>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-base font-semibold text-[#0B1E2D]">
              {resumePage.educationSection.school}
            </h3>
            <span className="font-mono text-xs text-[#2E526B]">
              {resumePage.educationSection.period}
            </span>
          </div>
          <p className="text-[15px] font-medium text-[#1B3B52]">
            {resumePage.educationSection.degree}
          </p>
          <p className="text-sm leading-6 text-[#1E3F56]">
            {resumePage.educationSection.coursework}
          </p>
          <p className="text-sm leading-6 text-[#1E3F56]">
            {resumePage.educationSection.certifications}
          </p>
        </section>
      </article>
    </SiteFrame>
  );
}
