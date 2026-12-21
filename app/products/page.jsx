import { DetailList, PageHeader } from "@/components/Layout";
import Photo from "@/components/Photo";
import BuildingScene from "@/components/scene/BuildingScene";
import { coverTypes } from "@/data/products";

export const metadata = {
  title: "Canopy and awning types",
  description:
    "Six kinds of canopies and awnings JBA Ventures installs around Charlotte, NC, and where each one makes sense.",
};

const chooseAluminum = [
  ["It has to take abuse", "Aluminum doesn't rust like steel, and there's no cover to fade or tear."],
  ["You need a real roof", "Solid panels, gutters and downspouts handle rain over people and equipment."],
  ["It's big or repeated", "Long runs and many matching openings across a property."],
];

const chooseFabric = [
  ["You want color or a logo", "Stripes, solids and printed names stand out from the street."],
  ["You want shape", "Fabric can curve and sweep over an entrance."],
  ["The look matters most", "Fabric softens a plain wall and dresses up a front door."],
];

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        title="Canopy and awning types"
        intro="Six kinds of cover we install, and where each one makes sense."
      />
      <section className="section">
        <div className="container cover-types">
          {coverTypes.map((cover) => (
            <article key={cover.title}>
              {cover.photo ? (
                <Photo {...cover.photo} alt={`${cover.title} installed by JBA Ventures`} />
              ) : (
                <div className="drawing drawing-framed">
                  <BuildingScene building={cover.drawing} />
                  <span className="drawing-label">Illustration</span>
                </div>
              )}
              <h3>{cover.title}</h3>
              <p>{cover.text}</p>
              <p>
                <b>Good for:</b> {cover.goodFor}
              </p>
            </article>
          ))}
        </div>
      </section>
      <section className="tinted section">
        <div className="container two-columns align-top">
          <div className="stack">
            <h2>Choose aluminum when</h2>
            <DetailList items={chooseAluminum} />
          </div>
          <div className="stack">
            <h2>Choose fabric when</h2>
            <DetailList items={chooseFabric} />
          </div>
        </div>
      </section>
    </>
  );
}
