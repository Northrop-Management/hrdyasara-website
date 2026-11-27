import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RasaProductDetailPage from "@/components/initiatives/rasa/shop/RasaProductDetailPage";
import { rasaProducts } from "@/data/initiatives/rasa/products";

type ProductRouteProps = {
  params: Promise<{ slug: string }>;
};

export const instant = false;

export function generateStaticParams() {
  return rasaProducts.map((product) => ({ slug: product.slug }));
}

function findProduct(slug: string) {
  return rasaProducts.find((product) => product.slug === slug);
}

export async function generateMetadata({
  params,
}: ProductRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) notFound();

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [product.image],
    },
  };
}

export default async function RasaProductPage({
  params,
}: ProductRouteProps) {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) notFound();

  const relatedProducts = rasaProducts
    .filter(
      (candidate) =>
        candidate.slug !== product.slug &&
        candidate.category === product.category,
    )
    .slice(0, 4);

  return (
    <RasaProductDetailPage
      product={product}
      relatedProducts={relatedProducts}
    />
  );
}
