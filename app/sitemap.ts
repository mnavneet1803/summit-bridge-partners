import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/constants";
import { getAllIndustrySlugs, getAllProjectSlugs, getAllBlogSlugs } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const staticPages = [
    "",
    "about/",
    "services/",
    "industries/",
    "portfolio/",
    "case-studies/",
    "blog/",
    "contact/",
    "privacy/",
    "terms/",
  ].map((path) => ({
    url: `${baseUrl}/${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const industryPages = getAllIndustrySlugs().map((slug) => ({
    url: `${baseUrl}/industries/${slug}/`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const portfolioPages = getAllProjectSlugs().map((slug) => ({
    url: `${baseUrl}/portfolio/${slug}/`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const caseStudyPages = getAllProjectSlugs().map((slug) => ({
    url: `${baseUrl}/case-studies/${slug}/`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const blogPages = getAllBlogSlugs().map((slug) => ({
    url: `${baseUrl}/blog/${slug}/`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }));

  return [...staticPages, ...industryPages, ...portfolioPages, ...caseStudyPages, ...blogPages];
}
