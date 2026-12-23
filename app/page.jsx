import Image from "next/image";
import Link from "next/link";
import { Steps } from "@/components/Layout";
import Photo from "@/components/Photo";
import { QuoteForm } from "@/components/QuoteForm";
import ScenePreview from "@/components/ScenePreview";
import ServiceMap from "@/components/ServiceMap";
import StatesServed from "@/components/StatesServed";
import { buildings } from "@/data/buildings";

const facts = [
  ["5 years", "in the awning and canopy industry"],
  ["Licensed", "and insured"],
  ["1-year", "warranty"],
  ["150 miles", "around Charlotte, NC"],
];

const recentWork = [
  {
    file: "pergola",
    position: "50% 45%",
    alt: "Louvered cover over grills in an apartment courtyard",
    caption: "Louvered cover, apartment courtyard",
  },
  {
    file: "break1",
    position: "50% 62%",
    alt: "Black-framed canopy over an outdoor break area",
    caption: "Canopy on posts, industrial building",
  },
  {
    file: "equip3",
    position: "50% 42%",
    alt: "Freestanding aluminum cover over outdoor equipment",
    caption: "Freestanding equipment cover",
  },
];

const steps = [
  [
    "Send the scope",
    "Tell us the building, how many openings and when you need it. Drawings help if you have them.",
  ],
  ["We measure", "We check the wall, clearances, drainage and how people and trucks use the space."],
  [
    "You get a quote",
    "Type, sizes, finish or fabric and price in writing, ready to share with an owner or contractor.",
  ],
  ["We install", "We agree on timing first, so entrances and docks are blocked as little as possible."],
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-photo">
          <Image
            src="/photos/hero.jpg"
            alt="Aluminum canopy on black posts covering picnic tables beside an industrial building, installed by JBA Ventures"
            fill
            priority
          />
          <div className="hero-text">
            <h1>We've got you covered</h1>
            <p className="lead">
              Aluminum canopies and fabric awnings for apartments, warehouses, business parks and homes around
              Charlotte.
            </p>
          </div>
        </div>
        <div className="hero-form">
          <div className="card">
            <QuoteForm title="Request a quote" />
          </div>
        </div>
      </section>

      <section className="facts">
        <div className="container">
          {facts.map(([fact, text]) => (
            <div key={fact}>
              <b>{fact}</b>
              {text}
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="stack">
            <h2>Shade built around your building</h2>
            <p className="lead">
              An apartment lobby, outdoor equipment and a staff break area all need different cover.
            </p>
          </div>
          <div className="building-cards">
            {buildings.map(({ slug, card }) => (
              <Link key={slug} href={`/buildings/${slug}`}>
                <Photo {...card.photo} />
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="blue section">
        <div className="container">
          <div className="heading-row">
            <h2>Recent work</h2>
            <Link href="/projects">
              <b>See all projects</b>
            </Link>
          </div>
          <div className="recent-work">
            {recentWork.map(({ caption, ...photo }) => (
              <Link key={photo.file} href="/projects">
                <Photo {...photo} className="" />
                <span>{caption}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="tinted section">
        <div className="container two-columns">
          <div className="stack">
            <h2>Preview it on your type of building</h2>
            <p className="lead">
              Switch the building and finish here. In the full design tool you can also set the type, fabric,
              size and quantity, then attach the design to your quote request.
            </p>
            <Link className="button" href="/design">
              Design yours
            </Link>
          </div>
          <ScenePreview />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>How a project runs</h2>
          <Steps items={steps} />
        </div>
      </section>

      <section className="blue section">
        <div className="container two-columns">
          <div className="stack">
            <h2>If you're within 150 miles of Charlotte, we can come to you</h2>
            <p className="lead">
              That covers much of North and South Carolina, plus nearby parts of Virginia, Tennessee and
              Georgia.
            </p>
            <Link className="button" href="/service-area">
              See the service area
            </Link>
          </div>
          <ServiceMap />
        </div>
        <StatesServed />
      </section>
    </>
  );
}
