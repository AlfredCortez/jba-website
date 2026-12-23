import Link from "next/link";
import { buildingMenu, productMenu, site } from "@/data/site";

const company = [
  ["/projects", "Our work"],
  ["/about", "About"],
  ["/process", "How it works"],
  ["/service-area", "Service area"],
  ["/faq", "FAQ"],
  ["/quote", "Get a quote"],
  ["/privacy", "Privacy"],
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div>
          <b>{site.name}</b>
          <p>
            Shade solutions within 150 miles of Charlotte, NC: aluminum canopies and fabric awnings. Licensed
            and insured.
          </p>
          <a href={site.phoneLink}>{site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.portalUrl}>Customer login</a>
        </div>
        <div>
          <b>Buildings</b>
          {[...buildingMenu, ...productMenu.slice(1)].map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <Link href="/design">Design yours</Link>
        </div>
        <div>
          <b>Company</b>
          {company.map(([href, label]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </div>
        <div className="copyright">© 2026 {site.name} · A portfolio project by Alfred Cortez, not a real business</div>
      </div>
    </footer>
  );
}
