import "@fontsource/archivo/600.css";
import "@fontsource/archivo/700.css";
import "@fontsource/public-sans/400.css";
import "@fontsource/public-sans/500.css";
import "@fontsource/public-sans/600.css";
import "@fontsource/public-sans/700.css";
import "./globals.css";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { site, states } from "@/data/site";

// Page titles and descriptions for browser tabs, Google and shared links.
export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", images: ["/photos/hero.jpg"] },
};

// Business details in the format search engines read.
const businessDetails = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  image: `${site.url}/photos/hero.jpg`,
  areaServed: states.map((name) => ({ "@type": "State", name })),
};

// Everything here wraps every page. `children` is the page itself.
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessDetails) }}
        />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div className="top-bar">
          <div className="container">
            <a href={site.phoneLink}>Call {site.phone}</a>
            <div className="top-links">
              <span>Proudly serving the Carolinas, Georgia, Tennessee and Virginia</span>
              <a className="portal-link" href={site.portalUrl}>Customer login</a>
            </div>
          </div>
        </div>
        <Header />
        <main id="main">
          {children}
          <CallToAction />
        </main>
        <Footer />
      </body>
    </html>
  );
}
