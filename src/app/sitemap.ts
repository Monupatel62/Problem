import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://problem.wohotech.in";
const now     = new Date().toISOString();

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl,                              lastModified: now, changeFrequency: "daily",   priority: 1.0 },
    { url: `${siteUrl}/problems`,                lastModified: now, changeFrequency: "daily",   priority: 0.9 },
    { url: `${siteUrl}/problems/daily`,          lastModified: now, changeFrequency: "daily",   priority: 0.9 },
    { url: `${siteUrl}/problems/topics`,         lastModified: now, changeFrequency: "weekly",  priority: 0.8 },
    { url: `${siteUrl}/problems/study-plan`,     lastModified: now, changeFrequency: "weekly",  priority: 0.7 },
    { url: `${siteUrl}/code`,                    lastModified: now, changeFrequency: "weekly",  priority: 0.6 },
  ];
}
