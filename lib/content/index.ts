import type {
  BlogPost,
  CaseStudyMetric,
  FAQ,
  Industry,
  PortfolioProject,
  Problem,
  ProcessStep,
  Service,
  TeamMember,
  Testimonial,
  TrustItem,
  WhyChooseItem,
} from "@/lib/types/content";

import trustBarData from "@/content/trust-bar.json";
import problemsData from "@/content/problems.json";
import servicesData from "@/content/services.json";
import processData from "@/content/process.json";
import metricsData from "@/content/metrics.json";
import whyChooseUsData from "@/content/why-choose-us.json";
import testimonialsData from "@/content/testimonials.json";
import faqData from "@/content/faq.json";
import portfolioData from "@/content/portfolio.json";
import industriesData from "@/content/industries/index.json";
import teamData from "@/content/team.json";
import blogData from "@/content/blog/index.json";

export function getTrustItems(): TrustItem[] {
  return trustBarData as TrustItem[];
}

export function getProblems(): Problem[] {
  return problemsData as Problem[];
}

export function getServices(): Service[] {
  return servicesData as Service[];
}

export function getProcessSteps(): ProcessStep[] {
  return processData as ProcessStep[];
}

export function getMetrics(): CaseStudyMetric[] {
  return metricsData as CaseStudyMetric[];
}

export function getWhyChooseUs(): WhyChooseItem[] {
  return whyChooseUsData as WhyChooseItem[];
}

export function getTestimonials(): Testimonial[] {
  return testimonialsData as Testimonial[];
}

export function getFAQs(): FAQ[] {
  return faqData as FAQ[];
}

export function getPortfolioProjects(): PortfolioProject[] {
  return portfolioData as PortfolioProject[];
}

export function getFeaturedProjects(): PortfolioProject[] {
  return (portfolioData as PortfolioProject[]).filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return (portfolioData as PortfolioProject[]).find((p) => p.slug === slug);
}

export function getIndustries(): Industry[] {
  return industriesData as Industry[];
}

export function getIndustryBySlug(slug: string): Industry | undefined {
  return (industriesData as Industry[]).find((i) => i.slug === slug);
}

export function getTeam(): TeamMember[] {
  return teamData as TeamMember[];
}

export function getBlogPosts(): BlogPost[] {
  return blogData as BlogPost[];
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return (blogData as BlogPost[]).find((p) => p.slug === slug);
}

export function getAllIndustrySlugs(): string[] {
  return (industriesData as Industry[]).map((i) => i.slug);
}

export function getAllProjectSlugs(): string[] {
  return (portfolioData as PortfolioProject[]).map((p) => p.slug);
}

export function getAllBlogSlugs(): string[] {
  return (blogData as BlogPost[]).map((p) => p.slug);
}
