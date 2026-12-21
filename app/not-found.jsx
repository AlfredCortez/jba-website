import Link from "next/link";
import { PageHeader } from "@/components/Layout";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHeader
      title="We can't find that page"
      intro="The address may have changed. Start from the home page, or look through our work."
    >
      <div className="button-row">
        <Link className="button" href="/">
          Go to the home page
        </Link>
        <Link className="button button-light" href="/projects">
          See our work
        </Link>
      </div>
    </PageHeader>
  );
}
