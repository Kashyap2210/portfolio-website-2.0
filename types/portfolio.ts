import type { LucideIcon } from "lucide-react";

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

export interface IHighlightDetails {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface IContactInfo {
  icon: LucideIcon;
  label: string;
  value: string;
  link: string | null;
}

export interface ICategory {
  id: string;
  label: string;
  icon: LucideIcon | null;
}
