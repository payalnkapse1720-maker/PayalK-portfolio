import { creativeContent } from "./creative";

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  role: string;
  title: string;
  description: string;
  email: string;
  resumeUrl: string;
  navLinks: NavItem[];
  footer: {
    copyright: string;
    links: SocialLink[];
  };
}

export const siteConfig: SiteConfig = {
  name: "Payal Kapse",
  role: "FULL-STACK DEVELOPER",
  title: "Payal Kapse — Full-Stack Web Developer & Portfolio",
  description:
    "TYBSc Computer Science student and full-stack web developer who designs, markets and creates with AI.",
  email: "payalnkapse1720@gmail.com",
  resumeUrl: "/resume/Payal-Kapse-Resume.pdf",
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    ...(creativeContent.items.length > 0
      ? [{ label: "Creative", href: "#creative" }]
      : []),
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],
  footer: {
    copyright: "© 2026 Payal Kapse. Crafted with care & code.",
    links: [
      { label: "LinkedIn", href: "" },
      { label: "GitHub", href: "" },
      { label: "Email", href: "mailto:payalnkapse1720@gmail.com" },
      { label: "X", href: "" },
    ],
  },
};
