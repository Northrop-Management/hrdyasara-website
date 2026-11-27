import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NewsMediaArticlePage from "@/components/resources/news-media/NewsMediaArticlePage";
import { newsMediaData } from "@/data/resources/newsMedia";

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

  return {
    title: story.title,
    description: story.description,
    openGraph: {
      title: story.title,
      description: story.description,
      images: [story.image],
    },
  };
}

export default async function NewsMediaStoryRoute({
  params,
}: NewsMediaRouteProps) {
  const { slug } = await params;
  const story = findStory(slug);
  if (!story) notFound();

  return <NewsMediaArticlePage story={story} />;
}
