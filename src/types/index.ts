export interface NavLink {
  label: string;
  href: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  id: string;
  title: string;
  repoName: string;
  description: string;
  highlights: string[];
  tech: string[];
  images: ProjectImage[];
  repo: string;
  live?: string;
}

export interface Role {
  title: string;
  period: string;
  note?: string;
}

export interface ExperienceItem {
  company: string;
  url: string;
  location: string;
  roles: Role[];
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  url: string;
}

export interface Achievement {
  title: string;
  issuer: string;
  period: string;
  url?: string;
}

export interface CodingStats {
  count: string;
  label: string;
  detail: string;
  platforms: string;
}

export type PromptLabStage = "raw" | "analysis" | "evaluation" | "refined";

export interface PromptLabExample {
  id: string;
  tab: string;
  raw: string;
  analysis: string[];
  evaluation: { label: string; value: string }[];
  refined: string;
}

export interface QuickAskItem {
  question: string;
  keywords: string[];
  answer: string;
  href: string;
  linkLabel: string;
}
