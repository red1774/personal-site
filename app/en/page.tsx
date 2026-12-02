import type { Metadata } from "next";
import AboutView from "@/components/AboutView";
import { SITE_CONTENT } from "@/data/portfolio";

export const metadata: Metadata = {
  title: SITE_CONTENT.en.aboutPage.metaTitle,
  description: SITE_CONTENT.en.aboutPage.metaDescription,
};

export default function EnAboutPage() {
  return <AboutView locale="en" />;
}
