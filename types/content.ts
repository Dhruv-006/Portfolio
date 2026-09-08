export interface Profile {
  name: string;
  displayName: string;
  role: string;
  shortBio: string;
  aboutBody: string;
  portraitSrc: string | null;
  cutoutSrc: string | null;
  resumeUrl: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  email: string | null;
  selectedSkills: string[];
  skillCategories: SkillCategory[];
  facts: ProfileFact[];
}

export interface SkillCategory {
  label: string;
  skills: string[];
}

export interface ProfileFact {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: string;
  year: string;
  shortDescription: string;
  description: string;
  role: string;
  technologies: string[];
  coverImage: string | null;
  gallery: string[];
  liveUrl?: string | null;
  githubUrl?: string | null;
  featured: boolean;
  order: number;
  problem: string;
  solution: string;
  challenges: string[];
  learnings: string[];
}

export interface ExperienceItem {
  id: string;
  type: "work" | "education";
  title: string;
  organization: string;
  period: string;
  description: string;
  technologies: string[];
  order: number;
}

export interface SocialLink {
  platform: string;
  url: string;
}
