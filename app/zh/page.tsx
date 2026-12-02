import type { Metadata } from "next";
import AboutView from "@/components/AboutView";
import { SITE_CONTENT } from "@/data/portfolio";

export const metadata: Metadata = {
  title: SITE_CONTENT.zh.aboutPage.metaTitle,
  description: SITE_CONTENT.zh.aboutPage.metaDescription,
};

export default function ZhAboutPage() {
  return <AboutView locale="zh" />;
}
