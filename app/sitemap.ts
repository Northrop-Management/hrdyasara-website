import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/siteConfig";
import { newsMediaData } from "@/data/resources/newsMedia";
// import { rasaProducts } from "@/data/initiatives/rasa/products";

const staticRoutes: ReadonlyArray<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/about/hrdyasara", changeFrequency: "monthly", priority: 0.9 },
  { path: "/about/meet-sara", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about/our-team", changeFrequency: "monthly", priority: 0.85 },
  { path: "/about/our-children", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about/our-objectives", changeFrequency: "monthly", priority: 0.85 },
  { path: "/about/our-projects", changeFrequency: "monthly", priority: 0.85 },
  { path: "/initiatives/pehchaan", changeFrequency: "monthly", priority: 0.85 },
  /* RaSa & Shop temporarily hidden from sitemap
  { path: "/initiatives/rasa", changeFrequency: "monthly", priority: 0.85 },
  { path: "/initiatives/rasa/shop", changeFrequency: "weekly", priority: 0.8 },
  {
    path: "/initiatives/rasa/refund-exchange-policy",
    changeFrequency: "yearly",
    priority: 0.3,
  },
  {
    path: "/initiatives/rasa/shipping-policy",
    changeFrequency: "yearly",
    priority: 0.3,
  },
  */
  {
    path: "/initiatives/self-help-group",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  { path: "/events", changeFrequency: "weekly", priority: 0.8 },
  {
    path: "/resources/sponsors-partners",
    changeFrequency: "monthly",
    priority: 0.75,
  },
  { path: "/resources/news-media", changeFrequency: "weekly", priority: 0.8 },
  { path: "/resources/gallery", changeFrequency: "monthly", priority: 0.75 },
  { path: "/resources/awards", changeFrequency: "monthly", priority: 0.75 },
  { path: "/connect/contact-us", changeFrequency: "monthly", priority: 0.85 },
  { path: "/donate", changeFrequency: "monthly", priority: 0.9 },
  {
    path: "/connect/volunteer-with-us",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  { path: "/connect/work-with-us", changeFrequency: "monthly", priority: 0.8 },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms-and-conditions", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-02");

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteConfig.url}${route.path === "/" ? "" : route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const newsEntries: MetadataRoute.Sitemap = newsMediaData.stories.map(
    (story) => ({
      url: `${siteConfig.url}/resources/news-media/${story.id}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  /* RaSa product sitemap entries temporarily hidden
  const productEntries: MetadataRoute.Sitemap = rasaProducts.map((product) => ({
    url: `${siteConfig.url}/initiatives/rasa/shop/${product.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.7,
  }));
  */

  return [...staticEntries, ...newsEntries];
}
