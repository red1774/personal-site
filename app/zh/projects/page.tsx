import type { Metadata } from "next";
import ProjectsView from "@/components/ProjectsView";
import { SITE_CONTENT } from "@/data/portfolio";

export const metadata: Metadata = {
  title: SITE_CONTENT.zh.projectsPage.metaTitle,
  description: SITE_CONTENT.zh.projectsPage.metaDescription,
};

export default function ZhProjectsPage() {
  return <ProjectsView locale="zh" />;
}
