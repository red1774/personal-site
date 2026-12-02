import type { Metadata } from "next";
import ResumeView from "@/components/ResumeView";
import { SITE_CONTENT } from "@/data/portfolio";

export const metadata: Metadata = {
  title: SITE_CONTENT.zh.resumePage.metaTitle,
  description: SITE_CONTENT.zh.resumePage.metaDescription,
};

export default function ZhResumePage() {
  return <ResumeView locale="zh" />;
}
