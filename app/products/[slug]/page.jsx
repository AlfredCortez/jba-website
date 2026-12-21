import OfferPage from "@/components/OfferPage";
import { fabrics, finishes, swatchBackground } from "@/data/colors";
import { findProduct, products } from "@/data/products";

export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { title, intro } = findProduct((await params).slug);
  return { title, description: intro };
}

export default async function ProductPage({ params }) {
  const product = findProduct((await params).slug);
  const { kind, title, text } = product.samples;
  const colors = kind === "fabrics" ? fabrics : finishes;
  return (
    <OfferPage
      {...product}
      usesTitle="Where it works well"
      choicesTitle="What you choose"
      quoteHref="/quote"
      designHref={`/design?type=${encodeURIComponent(product.designType)}`}
      designLabel="Design yours"
    >
      <section className="section samples">
        <div className="container">
          <h2>{title}</h2>
          <p>{text}</p>
          <ul className={`sample-grid ${kind}`}>
            {colors.map((color) => (
              <li key={color.name}>
                <i style={{ background: swatchBackground(color, 14) }} />
                {color.name}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </OfferPage>
  );
}
