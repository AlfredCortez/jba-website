"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";

// The blue strip above the footer. The quote and privacy pages don't need it.
export default function CallToAction() {
  const pathname = usePathname();
  if (pathname.startsWith("/quote") || pathname.startsWith("/privacy")) return null;

  return (
    <section className="call-to-action blue section">
      <div className="container">
        <h2>Talk to us about your project</h2>
        <div className="button-row">
          <Link className="button" href="/quote">
            Get a quote
          </Link>
          <a href={site.phoneLink}>
            <b>or call {site.phone}</b>
          </a>
        </div>
      </div>
    </section>
  );
}
