
import { ourObjectivesPageData } from "@/data/about/ourObjectivesPageData";

export const coreObjectivesData = {
  eyebrow: "FOUNDATION PILLARS",

  heading: {
    normal: "Our Core",
    highlighted: "Objectives",
  },

  description: ourObjectivesPageData.description,

  objectives: ourObjectivesPageData.objectives.map(
    ({ id, number, title, description, icon, color, href }) => ({
      id,
      number,
      title,
      description,
      icon,
      color,
      href,
    }),
  ),
} as const;
