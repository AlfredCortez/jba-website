import { PageHeader } from "@/components/Layout";
import { faq } from "@/data/faq";

export const metadata = {
  title: "Common questions",
  description:
    "Answers on cost, permits, drainage, truck clearance, warranty and choosing between aluminum and fabric.",
};

export default function FaqPage() {
  return (
    <>
      <PageHeader
        title="Common questions"
        intro="What owners, property managers and contractors ask before they order."
      />
      <section className="section">
        <div className="container faq">
          {faq.map(({ question, answer }, index) => (
            <details key={question} open={index === 0}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
