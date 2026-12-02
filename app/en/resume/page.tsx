import type { Metadata } from "next";
import ResumeView from "@/components/ResumeView";
import { SITE_CONTENT } from "@/data/portfolio";

export const metadata: Metadata = {
  title: SITE_CONTENT.en.resumePage.metaTitle,
  description: SITE_CONTENT.en.resumePage.metaDescription,
};

export default function EnResumePage() {
  return <ResumeView locale="en" />;
}
