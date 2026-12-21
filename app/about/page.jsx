import { DetailList } from "@/components/Layout";
import Photo from "@/components/Photo";

export const metadata = {
  title: "About",
  description:
    "JBA Ventures supplies and installs aluminum canopies and fabric awnings within 150 miles of Charlotte, NC.",
};

const promises = [
  ["Licensed and insured", "Ask and we'll share the details for your vendor file."],
  ["A 1-year warranty", "We'll give you the terms in writing with your quote."],
  [
    "Clear advice",
    "If an option won't suit your wall, or would get in the way of trucks or tenants, we'll say so before you order.",
  ],
];

export default function AboutPage() {
  return (
    <>
      <section className="page-header">
        <div className="container two-columns">
          <div className="stack">
            <h1>About JBA Ventures</h1>
            <p className="lead">
              We supply and install aluminum canopies and fabric awnings within 150 miles of Charlotte, North
              Carolina.
            </p>
            <p>
              We have 5 years in the industry. Most of our work is on city apartments, warehouses and
              industrial business parks, from a single entrance to every side of a large building. We do
              awnings for homes, too.
            </p>
          </div>
          <Photo
            file="pergola"
            alt="Louvered shade over grills in an apartment courtyard"
            position="50% 45%"
            className="photo photo-wide"
            priority
          />
        </div>
      </section>
      <section className="section">
        <div className="container two-columns">
          <h2>What you can count on</h2>
          <DetailList items={promises} />
        </div>
      </section>
    </>
  );
}
