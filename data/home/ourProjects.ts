
import { ourProjectsPageData } from "@/data/about/ourProjectsPageData";
export type { Project, ProjectIcon } from "@/data/about/ourProjectsPageData";

export const ourProjectsData = {
  eyebrow: "CREATING MEANINGFUL CHANGE",

  heading: {
    normal: "Our",
    highlighted: "Projects",
  },

  description:
    "A range of meaningful initiatives creating inclusion, care, and opportunity.",

  projects: ourProjectsPageData.projects,
};
