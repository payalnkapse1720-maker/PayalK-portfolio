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
  badge: "SKILLS",
  heading: "Disciplines & Focus Areas",
  description:
    "Web development first, supported by marketing, AI video and design.",
  categories: [
    {
      id: "development",
      category: "WEB",
      title: "Development",
      description:
        "Responsive, accessible websites, from the interface to the database.",
      icon: "terminal",
      status: "active",
      isCore: true,
      chips: ["HTML", "CSS", "JavaScript", "Next.js"],
    },
    {
      id: "digital-marketing",
      category: "MARKETING",
      title: "Digital Marketing",
      description:
        "Social media management and content creation for Instagram, YouTube and Facebook.",
      icon: "trending_up",
      status: "active",
      chips: ["Social media", "Content creation", "Instagram", "YouTube"],
    },
    {
      id: "ai-video",
      category: "AI VIDEO",
      title: "AI Video & Prompting",
      description:
        "AI video creation, prompting and editing with AI tools, CapCut and VN.",
      icon: "movie_filter",
      status: "active",
      chips: ["AI tools", "CapCut", "VN", "Canva AI"],
    },
    {
      id: "visual-design",
      category: "DESIGN",
      title: "Visual Design",
      description:
        "Social posts, banners and graphics designed in Canva.",
      icon: "draw",
      status: "active",
      chips: ["Canva", "Graphic design"],
    },
    {
      id: "app-development",
      category: "NEXT",
      title: "App Development",
      description:
        "Not yet active. This will be added with my first client project.",
      icon: "lock",
      status: "coming-soon",
      chips: [],
    },
  ],
};
