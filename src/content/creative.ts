export interface CreativeItem {
  id: string;
  title: string;
  category: string;
  description: string;
  mediaUrl: string;
}

export interface CreativeContent {
  sectionId: string;
  badge: string;
  heading: string;
  items: CreativeItem[];
}

export const creativeContent: CreativeContent = {
  sectionId: "creative",
  badge: "CREATIVE WORK",
  heading: "AI Video & Visual Design",
  items: [],
};
