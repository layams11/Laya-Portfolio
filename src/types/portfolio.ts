export type PageRoute = 'home' | 'projects' | 'blog';

export interface ProjectFile {
  id: string;
  fileCode: string;
  tabLabel: string;
  tabColor: 'marigold' | 'terracotta' | 'sage' | 'cobalt';
  title: string;
  subtitle: string;
  category: 'AI & ML' | 'Full-Stack' | 'Systems';
  year: string;
  status: string;
  summaryPoints: string[];
  techStack: string[];
  architectureOutline: string[];
  elaborationNotes: string;
  githubUrl: string;
  liveUrl?: string;
  previewKind: 'finance' | 'chaatbazaar' | 'closet';
}

export interface BlogSection {
  heading: string;
  body: string;
  points?: string[];
  subsections?: {
    heading: string;
    body: string;
    points?: string[];
  }[];
  codeBlock?: {
    language: string;
    label?: string;
    code: string;
  };
  table?: {
    headers: string[];
    rows: string[][];
  };
  storyNote?: {
    label: string;
    text: string;
  };
  diagram?: 'korvai-tree' | 'tala-stack';
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: 'AI & Security' | 'Systems & DSA' | 'Art & Code' | 'Business & Stage';
  publishedAt: string;
  readTime: string;
  status?: 'Full Essay' | 'Outline';
  outlineSections: BlogSection[];
  draftPrompt?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface TimelineMilestone {
  id: string;
  kind: 'Industry Experience' | 'Milestones';
  title: string;
  organization: string;
  period: string;
  locationOrTag: string;
  summary: string;
  highlights: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  meta?: string;
  logoKind: 'oracle' | 'nptel' | 'cisco' | 'paloalto' | 'infosys';
}

