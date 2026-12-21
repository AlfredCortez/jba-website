import OfferPage from "@/components/OfferPage";
import { buildings, findBuilding } from "@/data/buildings";

// One file, three pages: this list tells Next.js which addresses to build.
export const generateStaticParams = () => buildings.map(({ slug }) => ({ slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { title, intro } = findBuilding((await params).slug);
  return { title, description: intro };
}

export default async function BuildingPage({ params }) {
  const building = findBuilding((await params).slug);
  return (
    <OfferPage
      {...building}
      usesTitle="Where it helps"
      choicesTitle="What we work out with you"
      quoteHref={`/quote?building=${building.slug}`}
      designHref={`/design?building=${building.slug}`}
      designLabel="Try it on a building"
    />
  );
}
