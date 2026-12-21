import { DetailList, PageHeader, Steps } from "@/components/Layout";
import { site } from "@/data/site";

export const metadata = {
  title: "How it works",
  description:
    "How a canopy or awning project runs with JBA Ventures, from first call to finished installation.",
};

const steps = [
  [
    "Send the scope",
    `Call ${site.phone} or send the form. Tell us the building type, the number of openings and your deadline.`,
  ],
  [
    "We measure",
    "We check wall construction, mounting height, door swing, truck clearance and where water will go.",
  ],
  [
    "You get a quote",
    "It lists types, sizes, quantities, finish or fabric and price, so you can compare it or pass it along.",
  ],
  ["We install", "We agree on dates and access, put everything up, and walk the finished work with you."],
];

const haveReady = [
  ["Drawings or photos", "Elevations are best. A clear photo of each opening works too."],
  ["Site rules", "Parking, working hours, dock schedules and who has to sign off on access."],
  ["Paperwork you need from us", "If you need a certificate of insurance or vendor forms, say so early."],
];

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        title="How it works"
        intro="What to expect, from your first call to the finished installation."
      />
      <section className="section">
        <div className="container">
          <Steps items={steps} />
        </div>
      </section>
      <section className="tinted section">
        <div className="container two-columns">
          <h2>What to have ready</h2>
          <DetailList items={haveReady} />
        </div>
      </section>
    </>
  );
}
