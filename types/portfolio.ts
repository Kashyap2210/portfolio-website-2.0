export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  category: "professional" | "personal" | "github";
  link?: string;
  achievements?: string[];
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
  achievements: string[];
  techStack: string[];
}

export interface Skill {
  category: string;
  items: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
