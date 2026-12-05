export interface HeroCardData {
  id: string;
  index: number;
  badge: string;
  title: string;
  description: string;
  icon: string;
  isHighlight?: boolean;
  chips: string[];
}

export interface SecondarySkill {
  id: string;
  name: string;
  icon: string;
}

export interface HeroContent {
  badge: string;
  headline: {
    start: string;
    accent: string;
    end: string;
  };
  subtext: string;
  ctaPrimary: {
    text: string;
    href: string;
  };
  ctaSecondary: {
    text: string;
    href: string;
    downloadFilename: string;
  };
  secondarySkillsLabel: string;
  secondarySkills: SecondarySkill[];
  cards: HeroCardData[];
}

export const heroContent: HeroContent = {
  badge: "TYBSc COMPUTER SCIENCE",
  headline: {
    start: "Full-stack ",
    accent: "web developer",
    end: " who designs, markets and creates with AI.",
  },
  subtext:
    "TYBSc Computer Science student building fast, responsive websites, from the interface to the database. I also create AI-powered video and content, and handle digital marketing and visual design.",
  ctaPrimary: {
    text: "View Projects",
    href: "#projects",
  },
  ctaSecondary: {
    text: "Download Resume",
    href: "/resume/Payal-Kapse-Resume.pdf",
    downloadFilename: "Payal-Kapse-Resume.pdf",
  },
  secondarySkillsLabel: "ALSO SKILLED IN",
  secondarySkills: [
    {
      id: "digital-marketing",
      name: "Digital Marketing",
      icon: "trending_up",
    },
    {
      id: "ai-video",
      name: "AI Video & Prompting",
      icon: "movie_filter",
    },
    {
      id: "graphic-design",
      name: "Visual Design",
      icon: "draw",
    },
  ],
  cards: [
    {
      id: "frontend",
      index: 0,
      badge: "CLIENT LAYER",
      title: "Frontend",
      description: "Interactive, fluid responsive interfaces with polished micro-interactions and state flow.",
      icon: "code",
      chips: ["HTML", "CSS", "JavaScript", "Next.js"],
    },
    {
      id: "fullstack",
      index: 1,
      badge: "CORE FOCUS",
      title: "Full-Stack Web Development",
      description: "I design, build and ship complete websites, from interface to database.",
      icon: "layers",
      isHighlight: true,
      chips: ["HTML", "CSS", "JavaScript", "Next.js"],
    },
    {
      id: "backend",
      index: 2,
      badge: "SERVER & DATA",
      title: "Backend",
      description: "Forms, databases and server-side logic behind the interface.",
      icon: "database",
      chips: ["MySQL"],
    },
  ],
};
