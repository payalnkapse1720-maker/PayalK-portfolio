export interface AboutContent {
  sectionId: string;
  badge: string;
  heading: {
    start: string;
    accent: string;
    end: string;
  };
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  paragraphs: string[];
  statChips: string[];
}

export const aboutContent: AboutContent = {
  sectionId: "about",
  badge: "ABOUT",
  heading: {
    start: "Building thoughtful web products with ",
    accent: "purpose",
    end: " and precision.",
  },
  image: {
    src: "/payal.jpg",
    alt: "Payal Kapse",
    width: 800,
    height: 800,
  },
  paragraphs: [
    "TYBSc Computer Science student who builds fast, responsive websites, from the interface to the database.",
    "I also create AI-powered video and content, and handle digital marketing and visual design.",
  ],
  statChips: [
    "4 client sites live",
    "Frontend + Backend",
    "AI video · Design · Social media",
  ],
};
