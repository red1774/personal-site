import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://reidbean.im";
  const now = new Date();

  return [
    { url: `${base}/zh`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/zh/resume`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/zh/projects`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/en`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/en/resume`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/en/projects`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];
}
