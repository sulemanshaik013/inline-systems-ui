import content from "@/content/insights.json";

export type Article = {
  title: string;
  summary: string;
  topic: string;
  date: string;
  author?: string;
  href: string;
};

export const articles = (content.articles as Article[])
  .slice()
  .sort((a, b) => b.date.localeCompare(a.date));
