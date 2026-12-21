import { PageHeader } from "@/components/Layout";
import { site } from "@/data/site";

export const metadata = {
  title: "Privacy",
  description: "What JBA Ventures collects when you request a quote, and how it is used.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy" />
      <section className="section">
        <div className="container stack">
          <h2>What we collect</h2>
          <p>
            When you request a quote, you give us your name, company, contact details, ZIP code and project
            details.
          </p>
          <h2>How we use it</h2>
          <p>We use it to answer you, prepare your quote and carry out work you ask for. We don't sell it.</p>
          <h2>Your choices</h2>
          <p>
            To see, correct or delete what we have about you, email {site.email} or call {site.phone}.
          </p>
        </div>
      </section>
    </>
  );
}
