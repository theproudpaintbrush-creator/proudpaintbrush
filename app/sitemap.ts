import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { CITIES } from "@/lib/cities";
import { getServiceSlugs } from "@/lib/services";
import { getAllPageKeys } from "@/lib/pages";
import { getAllProjects } from "@/lib/projects";
import { lastModified } from "@/lib/lastmod";

const BASE_URL = "https://www.theproudpaintbrush.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latestPost = posts.map((p) => new Date(p.updated ?? p.date)).sort((a, b) => b.getTime() - a.getTime())[0];
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: lastModified("app/page.tsx"), changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/exterior-painting`, lastModified: lastModified("content/hubs/exterior.json", "app/exterior-painting/page.tsx"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/interior-painting`, lastModified: lastModified("content/hubs/interior.json", "app/interior-painting/page.tsx"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/cabinet-painting`, lastModified: lastModified("content/hubs/cabinet.json", "app/cabinet-painting/page.tsx"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/our-story`, lastModified: lastModified("app/our-story/page.tsx"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/our-vision`, lastModified: lastModified("app/our-vision/page.tsx"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/core-values`, lastModified: lastModified("app/core-values/page.tsx"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/testimonials`, lastModified: lastModified("app/testimonials/page.tsx"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/faq`, lastModified: lastModified("app/faq/page.tsx"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/contact`, lastModified: lastModified("app/contact/page.tsx"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/book`, lastModified: lastModified("app/book/page.tsx"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/blog`, lastModified: latestPost, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/projects`, lastModified: lastModified("app/projects/page.tsx", ...getAllProjects().map((p) => `content/projects/${p.slug}.json`)), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/warranty-claim`, lastModified: lastModified("app/warranty-claim/page.tsx"), changeFrequency: "yearly", priority: 0.5 },
    { url: `${BASE_URL}/certificate-of-insurance`, lastModified: lastModified("app/certificate-of-insurance/page.tsx"), changeFrequency: "yearly", priority: 0.5 },
    { url: `${BASE_URL}/checklist`, lastModified: lastModified("app/checklist/page.tsx"), changeFrequency: "monthly", priority: 0.75 },
  ];

  const projectPages: MetadataRoute.Sitemap = getAllProjects().map((p) => ({
    url: `${BASE_URL}/projects/${p.slug}`,
    lastModified: lastModified(`content/projects/${p.slug}.json`) ?? new Date(p.date),
    changeFrequency: "yearly" as const,
    priority: 0.65,
  }));

  const exteriorCityPages: MetadataRoute.Sitemap = CITIES.map((c) => ({
    url: `${BASE_URL}/exterior-painting/${c.slug}`,
    lastModified: lastModified("lib/cities.ts", "app/exterior-painting/[city]/page.tsx"),
    changeFrequency: "monthly" as const,
    priority: 0.95,
  }));

  const interiorCityPages: MetadataRoute.Sitemap = CITIES.map((c) => ({
    url: `${BASE_URL}/interior-painting/${c.slug}`,
    lastModified: lastModified("lib/cities.ts", "app/interior-painting/[city]/page.tsx"),
    changeFrequency: "monthly" as const,
    priority: 0.95,
  }));

  const cabinetCityPages: MetadataRoute.Sitemap = CITIES.map((c) => ({
    url: `${BASE_URL}/cabinet-painting/${c.slug}`,
    lastModified: lastModified("lib/cities.ts", "app/cabinet-painting/[city]/page.tsx"),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const interiorServicePages: MetadataRoute.Sitemap = getServiceSlugs("interior").map((slug) => ({
    url: `${BASE_URL}/interior-painting/${slug}`,
    lastModified: lastModified(`content/services/interior/${slug}.json`),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const exteriorServicePages: MetadataRoute.Sitemap = getServiceSlugs("exterior").map((slug) => ({
    url: `${BASE_URL}/exterior-painting/${slug}`,
    lastModified: lastModified(`content/services/exterior/${slug}.json`),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const contentPages: MetadataRoute.Sitemap = getAllPageKeys().map((key) => ({
    url: `${BASE_URL}/${key}`,
    lastModified: lastModified(`content/pages/${key}.json`),
    changeFrequency: "monthly" as const,
    priority: key.includes("/") ? 0.7 : 0.75,
  }));

  const blogPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...staticPages,
    ...exteriorCityPages,
    ...interiorCityPages,
    ...cabinetCityPages,
    ...interiorServicePages,
    ...exteriorServicePages,
    ...contentPages,
    ...projectPages,
    ...blogPages,
  ];
}
