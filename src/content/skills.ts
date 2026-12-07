export type SkillStatus = "active" | "coming-soon";

export interface SkillCategory {
  id: string;
  category: string;
  title: string;
  description: string;
  icon: string;
  status: SkillStatus;
  isCore?: boolean;
  chips: string[];
}

export interface SkillsContent {
  sectionId: string;
  badge: string;
  heading: string;
  description: string;
  categories: SkillCategory[];
}

export const skillsContent: SkillsContent = {
  sectionId: "skills",
  badge: "SKILLS / FANNED STACK",
  heading: "Disciplines & Focus Areas",
  description:
    "A disciplined cross-section bridging technical software engineering with high-touch aesthetic direction.",
  categories: [
    {
      id: "development",
      category: "ENGINEERING",
      title: "Development",
      description:
        "Building responsive, accessible websites and reliable interfaces from the UI to the database.",
      icon: "terminal",
      status: "active",
      isCore: true,
      chips: ["HTML", "CSS", "JavaScript", "Next.js"],
    },
    {
      id: "digital-marketing",
      category: "STRATEGY",
      title: "Digital Marketing",
      description:
        "Data-backed acquisition funnels, behavioral audience segmentation, and organic search growth.",
      icon: "trending_up",
      status: "active",
      chips: ["Social media", "Content creation", "Instagram", "YouTube"],
    },
    {
      id: "ai-video",
      category: "GENERATIVE",
      title: "AI Video & Prompting",
      description:
        "Pioneering narrative workflows using modern diffusion motion models and post-production craft.",
      icon: "movie_filter",
      status: "active",
      chips: ["AI tools", "CapCut", "VN", "Canva AI"],
    },
    {
      id: "visual-design",
      category: "AESTHETICS",
      title: "Visual Design",
      description:
        "Editorial typography, modular design systems, brand guidelines, and high-conversion graphic collateral.",
      icon: "draw",
      status: "active",
      chips: ["Canva", "Graphic design"],
    },
    {
      id: "app-development",
      category: "EXPANSION",
      title: "App Development",
      description:
        "Not yet active. This will be added with my first client project.",
      icon: "lock",
      status: "coming-soon",
      chips: [],
    },
  ],
};
