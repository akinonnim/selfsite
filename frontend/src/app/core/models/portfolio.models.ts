export type Language = 'pt' | 'en';
export type Theme = 'light' | 'dark';

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface NavItem {
  id: string;
  label: LocalizedText;
}

export interface ServiceItem {
  id: string;
  icon: string;
  category: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  yearLabel: string;
  role: LocalizedText;
  company: string;
  period: LocalizedText;
  location: string;
  summary: LocalizedText;
  highlights: LocalizedText[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: LocalizedText;
  period: string;
  details?: LocalizedText;
}

export interface VolunteeringItem {
  id: string;
  role: LocalizedText;
  organization: string;
  period: LocalizedText;
  description: LocalizedText;
  impactBadge: LocalizedText;
}

export interface TechDetailItem {
  id: string;
  name: string;
  shortCode: string;
  description: LocalizedText;
}

export interface TechTab {
  id: string;
  label: string;
  items: TechDetailItem[];
}

export interface ProjectItem {
  id: string;
  emoji: string;
  category: LocalizedText;
  subtitle: LocalizedText;
  thumbnailCaption: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedText[];
  stack: string[];
  demoUrl?: string;
  repoUrl: string;
}

export interface ProfileCardItem {
  id: string;
  platform: string;
  icon: string;
  metricValue: string;
  metricLabel: LocalizedText;
  handle: string;
  subLabel: LocalizedText;
  url: string;
}

export interface SocialLinkItem {
  id: string;
  name: string;
  handle: string;
  icon: string;
  href: string;
  external: boolean;
  copyValue?: string;
}

export interface ResourceLinkItem {
  id: string;
  label: LocalizedText;
  href: string;
}

export interface FeedbackSubmission {
  name: string;
  email: string;
  message: string;
  submittedAt: string;
}
