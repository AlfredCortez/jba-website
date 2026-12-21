import Link from "next/link";
import { DetailList } from "./Layout";
import Photo from "./Photo";

// The shared layout for building pages and product pages.
export default function OfferPage({
  title,
  intro,
  photo,
  usesTitle,
  uses,
  choicesTitle,
  choices,
  note,
  quoteHref,
  designHref,
  designLabel,
  children,
}) {
  return (
    <>
      <section className="page-header">
        <div className="container two-columns">
          <div className="stack">
            <h1>{title}</h1>
            <p className="lead">{intro}</p>
            <div className="button-row">
              <Link className="button" href={quoteHref}>
                Get a quote
              </Link>
              <Link className="button button-light" href={designHref}>
                {designLabel}
              </Link>
            </div>
          </div>
          <Photo {...photo} className="photo photo-wide" priority />
        </div>
      </section>
      <section className="section">
        <div className="container two-columns align-top">
          <div className="stack">
            <h2>{usesTitle}</h2>
            <DetailList items={uses} />
          </div>
          <div className="stack">
            <h2>{choicesTitle}</h2>
            <DetailList items={choices} />
          </div>
        </div>
      </section>
      {children}
      <section className="tinted note">
        <div className="container two-columns">
          <h2>Good to know</h2>
          <p className="lead">{note}</p>
        </div>
      </section>
    </>
  );
}
