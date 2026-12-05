import OurChildrenHero from "@/components/about/OurChildrenHero";
import OurChildrenGallery from "@/components/about/OurChildrenGallery";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Our Children",
  description:
    "Meet the children at the heart of HrdyaSara Foundation and learn about their growing inclusive community.",
  path: "/about/our-children",
});

export default function OurChildrenPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about/hrdyasara" },
          { name: "Our Children", path: "/about/our-children" },
        ])}
      />
      <OurChildrenHero />
      <OurChildrenGallery />
    </>
  );
}
