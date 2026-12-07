export interface ContactContent {
  sectionId: string;
  badge: string;
  heading: string;
  description: string;
  form: {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    interestsLabel: string;
    interests: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    submittingLabel: string;
  };
  inboxLabel: string;
  email: string;
  availabilityNote: string;
  resumeLabel: string;
  resumeUrl: string;
}

export const contactContent: ContactContent = {
  sectionId: "contact",
  badge: "COMMUNICATION",
  heading: "Let's build something remarkable.",
  description:
    "Open to freelance website projects, full-stack web development roles, and creative collaborations.",
  form: {
    nameLabel: "Your Full Name",
    namePlaceholder: "Your name",
    emailLabel: "Email Address",
    emailPlaceholder: "you@example.com",
    interestsLabel: "I'm interested in",
    interests: [
      "Website Development",
      "Digital Marketing",
      "AI Video & Prompting",
      "Visual Design",
    ],
    messageLabel: "Project or Opportunity Note",
    messagePlaceholder:
      "Tell me about your website, timeline, or opportunity...",
    submitLabel: "Send Message",
    submittingLabel: "Sending...",
  },
  inboxLabel: "Primary Inbox",
  email: "payalnkapse1720@gmail.com",
  availabilityNote:
    "Based in India (UTC +5:30). Typically responding within 24 hours to website and creative inquiries.",
  resumeLabel: "Download Resume",
  resumeUrl: "/resume/Payal-Kapse-Resume.pdf",
};
