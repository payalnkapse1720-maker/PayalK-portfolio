export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  chip?: string;
  description?: string;
}

export interface ExperienceContent {
  sectionId: string;
  badge: string;
  heading: string;
  items: ExperienceItem[];
}

export const experienceContent: ExperienceContent = {
  sectionId: "experience",
  badge: "EXPERIENCE",
  heading: "Experience and education.",
  items: [
    {
      id: "freelance-web-developer",
      title: "Freelance Web Developer",
      organization: "Independent",
      chip: "Ongoing",
      description:
        "Built and launched websites for four clients across e-commerce, hospitality and business; currently developing a corporate portal.",
    },
    {
      id: "bsc-computer-science",
      title: "B.Sc. Computer Science",
      organization: "Abasaheb Garware College",
      chip: "Pursuing",
    },
    {
      id: "hsc-12th",
      title: "HSC (12th)",
      organization: "Muktangan College",
    },
  ],
};
