export interface Service {
  id: string;
  slug: string;
  title: string;
  outcome: string;
  description: string;
  benefits: string[];
  icon: string;
}

export interface Industry {
  slug: string;
  name: string;
  headline: string;
  icon: string;
  problems: string[];
  solutions: { title: string; description: string }[];
  results: string[];
  testimonial?: {
    quote: string;
    name: string;
    role: string;
  };
}

export interface PortfolioProject {
  slug: string;
  client: string;
  industry: string;
  headline: string;
  metric: string;
  challenge: string;
  solution: string;
  results: { label: string; value: string }[];
  quote?: string;
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  business: string;
  location: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ProcessStep {
  number: number;
  title: string;
  description: string;
}

export interface TrustItem {
  label: string;
  description: string;
  icon: string;
}

export interface Problem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
  icon: string;
}

export interface CaseStudyMetric {
  value: string;
  label: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
}
