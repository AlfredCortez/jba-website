import { Suspense } from "react";
import { DetailList, PageHeader } from "@/components/Layout";
import QuoteFormFromLink, { QuoteForm } from "@/components/QuoteForm";
import { site } from "@/data/site";

export const metadata = {
  title: "Get a quote",
  description: "Request a quote for an aluminum canopy or fabric awning within 150 miles of Charlotte, NC.",
};

const helpful = [
  ["Number of openings", "Doors, docks or windows, with rough widths."],
  ["Drawings or photos", "Attach them to your email."],
  ["Wall type", "Brick, block, concrete panel, metal panel or stucco."],
  ["Your dates", "When you need the quote, and when you need the work done."],
];

export default function QuotePage() {
  return (
    <>
      <PageHeader
        title="Get a quote"
        intro="One entrance or a whole property. Rough details are fine to start."
      />
      <section className="section">
        <div className="container two-columns align-top">
          <div>
            <Suspense fallback={<QuoteForm full />}>
              <QuoteFormFromLink />
            </Suspense>
          </div>
          <div className="stack">
            <h2>Prefer to talk?</h2>
            <p className="lead">
              Call{" "}
              <a href={site.phoneLink}>
                <b>{site.phone}</b>
              </a>
              <br />
              Email{" "}
              <a href={`mailto:${site.email}`}>
                <b>{site.email}</b>
              </a>
            </p>
            <h3>Helpful to have ready</h3>
            <DetailList items={helpful} />
          </div>
        </div>
      </section>
    </>
  );
}
