import { PageHeader } from "@/components/Layout";
import ServiceMap from "@/components/ServiceMap";
import StatesServed from "@/components/StatesServed";
import { cities } from "@/data/cities";
import { site } from "@/data/site";

export const metadata = {
  title: "Service area",
  description:
    "JBA Ventures installs canopies and awnings within 150 miles of Charlotte, in NC, SC, GA, TN and VA.",
};

export default function ServiceAreaPage() {
  return (
    <>
      <PageHeader
        title="We serve 150 miles around Charlotte"
        intro={`Near the edge, or not sure? Call ${site.phone} and ask.`}
      />
      <section className="section">
        <div className="container two-columns align-top">
          <div className="stack">
            <h2>Cities in range</h2>
            <ul className="city-list">
              {cities.map((city) => (
                <li key={city.name}>
                  {city.name}, {city.state}
                  <span>{city.miles} mi</span>
                </li>
              ))}
            </ul>
            <p className="small">
              Approximate straight-line miles from Charlotte. We serve the towns in between, too.
            </p>
          </div>
          <ServiceMap />
        </div>
        <StatesServed />
      </section>
    </>
  );
}
