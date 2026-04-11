import type {
  Experience,
  Project,
  Skill,
  SocialLink,
} from "../../types/portfolio";

export const skills: Skill[] = [
  {
    category: "Frameworks & Libraries",
    items: ["NestJS", "Express.js", "React.js", "Angular"],
  },
  {
    category: "Technologies",
    items: [
      "Node.js",
      "TypeScript",
      "JavaScript",
      "MySQL",
      "TypeORM",
      "MongoDB",
      "REST APIs",
    ],
  },
  {
    category: "Tools",
    items: ["Git", "Docker", "HTML", "CSS", "Tailwind CSS", "Bootstrap"],
  },
];

export const experiences: Experience[] = [
  {
    id: "agram-legal",
    title: "Agram Legal – ITO Application",
    company: "Bellex",
    period: "Oct 2024 - Present",
    description:
      "Implemented business modules including Billing, Leave Management, History Entities, and multi-role Approval Flows.",
    achievements: [
      "Developed reusable History Services architecture, reducing history-related code by 30%",
      "Implemented project-wide RegistryService to eliminate circular dependencies",
      "Improved maintainability and code organization across the application",
    ],
    techStack: ["NestJS", "TypeScript", "MySQL", "TypeORM"],
  },
  {
    id: "turf24",
    title: "Turf24 – Turf Booking Platform",
    company: "Bellex",
    period: "Oct 2024 - Present",
    description:
      "Refactored backend using TypeScript Generics for reusability and built integrated reusable HistoryServices module.",
    achievements: [
      "Refactored backend using TypeScript Generics for better reusability",
      "Built and integrated reusable HistoryServices module for consistent auditing",
      "Improved code quality and maintainability",
    ],
    techStack: ["NestJS", "TypeScript", "MySQL", "TypeORM"],
  },
  {
    id: "investment-advisor",
    title: "Investment Advisor",
    company: "Bellex",
    period: "Oct 2024 - Present",
    description:
      "Refactored legacy code with a Generic Search Method and standardized DTO structures.",
    achievements: [
      "Reduced code duplication by 50% using shared Generic Interfaces",
      "Implemented Generic Search Method for improved query flexibility",
      "Currently integrating RegistryService pattern for better system scalability",
    ],
    techStack: ["NestJS", "TypeScript", "MySQL", "TypeORM"],
  },
];

export const projects: Project[] = [
  {
    id: "invoice-workflow",
    title: "Invoice & Workflow Management System",
    description:
      "Full-stack application automating invoice generation and workflow management for firms. Currently deployed and used in production.",
    techStack: ["NestJS", "TypeScript", "MySQL", "TypeORM", "React"],
    category: "personal",
    achievements: [
      "Developed modular backend with RegistryService for scalable, maintainable code",
      "Implemented Generic Search Method mimicking MySQL functionality",
      "Built custom state management using Map data structure for O(1) lookups",
      "Reduced UI codebase by 20% with custom RegistryService and Generic BaseService",
      "Improved UI performance and responsiveness with optimized state management",
    ],
  },
  {
    id: "agram-legal-project",
    title: "Agram Legal – ITO Application",
    description:
      "Enterprise-grade legal workflow management system with billing, leave management, and approval flows.",
    techStack: ["NestJS", "TypeScript", "MySQL", "TypeORM"],
    category: "professional",
    achievements: [
      "Reduced history-related code by 30%",
      "Eliminated circular dependencies project-wide",
      "Implemented multi-role approval workflows",
    ],
  },
  {
    id: "turf24-project",
    title: "Turf24 – Turf Booking Platform",
    description:
      "Platform for booking sports turfs with integrated payment and scheduling systems.",
    techStack: ["NestJS", "TypeScript", "MySQL", "TypeORM"],
    category: "professional",
    achievements: [
      "Refactored backend using TypeScript Generics",
      "Built reusable HistoryServices module",
      "Improved code reusability and maintainability",
    ],
  },
  {
    id: "investment-advisor-project",
    title: "Investment Advisor Platform",
    description:
      "Financial advisory platform with advanced search and data management capabilities.",
    techStack: ["NestJS", "TypeScript", "MySQL", "TypeORM"],
    category: "professional",
    achievements: [
      "Reduced code duplication by 50%",
      "Standardized DTO structures with Generic Interfaces",
      "Implementing RegistryService pattern for scalability",
    ],
  },
];

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/Kashyap2210",
    icon: "Github",
  },
  {
    url: "https://www.linkedin.com/in/kashyapsolanki2210/",
    name: "LinkedIn",
    icon: "Linkedin",
  },
  // {
  //   name: "Email",
  //   url: "mailto:kash.cdac@gmail.com",
  //   icon: "Mail",
  // },
];

export const totalItExperience = "1.7 years";

export const aboutText = `Software Engineer with ${totalItExperience} of professional experience designing and optimizing REST APIs using NestJS, Node.js, TypeScript, MySQL, and TypeORM. At Bellex, I've delivered production-grade modules across 3 major projects, reducing code duplication by 40% and improving SQL query performance.

I specialize in backend architecture, database optimization, and third-party API integrations. My expertise lies in creating scalable, maintainable solutions using modern design patterns like RegistryService and Generic TypeScript implementations.

Currently working on enterprise-grade applications including legal workflow management, booking platforms, and financial advisory systems.`;
