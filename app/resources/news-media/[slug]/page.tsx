import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NewsMediaArticlePage from "@/components/resources/news-media/NewsMediaArticlePage";
import JsonLd from "@/components/seo/JsonLd";
import { newsMediaData } from "@/data/resources/newsMedia";
import { absoluteUrl, buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

type NewsMediaRouteProps = {
  params: Promise<{ slug: string }>;
};

export const instant = false;

function findStory(slug: string) {
  return newsMediaData.stories.find((story) => story.id === slug);
}

export function generateStaticParams() {
  return newsMediaData.stories.map((story) => ({ slug: story.id }));
}

export async function generateMetadata({
  params,
}: NewsMediaRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const story = findStory(slug);
  if (!story) notFound();

  return buildPageMetadata({
    title: story.title,
    description: story.description,
    path: `/resources/news-media/${story.id}`,
    image: story.image,
    type: "article",
  });
}

export default async function NewsMediaStoryRoute({
  params,
}: NewsMediaRouteProps) {
  const { slug } = await params;
  const story = findStory(slug);
  if (!story) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: story.title,
    description: story.description,
    datePublished: story.dateTime,
    image: [absoluteUrl(story.image)],
    mainEntityOfPage: absoluteUrl(`/resources/news-media/${story.id}`),
    author: {
      "@type": "NGO",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "NGO",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "News & Media", path: "/resources/news-media" },
            { name: story.title, path: `/resources/news-media/${story.id}` },
          ]),
          articleJsonLd,
        ]}
      />
      <NewsMediaArticlePage story={story} />
    </>
  );
}
