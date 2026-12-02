import type { Metadata } from "next";
import ProjectsView from "@/components/ProjectsView";
import { SITE_CONTENT } from "@/data/portfolio";

export const metadata: Metadata = {
  title: SITE_CONTENT.en.projectsPage.metaTitle,
  description: SITE_CONTENT.en.projectsPage.metaDescription,
};

export default function EnProjectsPage() {
  return <ProjectsView locale="en" />;
}
