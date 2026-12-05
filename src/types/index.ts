export type ProjectCategory = 'ai' | 'ml' | 'genai' | 'software';

export type ExperienceType = 'internship' | 'full-time' | 'part-time' | 'freelance';

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription?: string;
  problemStatement?: string;
  objective?: string;
  features: string[];
  technologies: string[];
  category: ProjectCategory;
  implementationApproach?: string;
  challenges?: string[];
  resultsAndLearnings?: string[];
  screenshots: string[];
  githubUrl?: string;
  liveUrl?: string;
  isFeatured: boolean;
  order: number;
}

export interface Skill {
  name: string;
  category: string;
  proficiency?: 'beginner' | 'intermediate' | 'advanced';
  verified: boolean;
}

export interface SkillCategory {
  name: string;
  icon: string;
  skills: Skill[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  type: ExperienceType;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string[];
  technologies?: string[];
  location?: string;
}

export interface Education {
  id: string;
  degree: string;
  field: string;
  institution: string;
  startYear: number;
  endYear?: number;
  current: boolean;
  cgpa?: number;
  location?: string;
  achievements?: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
  verified: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface SocialLink {
  label: string;
  url: string;
  icon: string;
  ariaLabel: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SEOData {
  title: string;
  description: string;
  canonicalUrl: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  twitterCard?: 'summary' | 'summary_large_image';
}