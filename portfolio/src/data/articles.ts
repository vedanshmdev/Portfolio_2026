import {
  getAllArticles,
  getLatestArticles,
} from "@/lib/articles";

export const articles = getAllArticles();
export const latestArticles = getLatestArticles(3);
