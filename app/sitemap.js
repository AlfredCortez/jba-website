import { buildings } from "@/data/buildings";
import { products } from "@/data/products";
import { site } from "@/data/site";

export const dynamic = "force-static";

// Tells search engines which pages exist.
export default function sitemap() {
  const pages = [
    "",
    "projects",
    "products",
    "design",
    "process",
    "service-area",
    "faq",
    "about",
    "quote",
    "privacy",
  ];
  const paths = [
    ...pages,
    ...buildings.map(({ slug }) => `buildings/${slug}`),
    ...products.map(({ slug }) => `products/${slug}`),
  ];
  return paths.map((path) => ({ url: path ? `${site.url}/${path}/` : `${site.url}/` }));
}
