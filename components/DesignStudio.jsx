"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { buildings, findBuilding } from "@/data/buildings";
import { fabrics, finishes } from "@/data/colors";
import { canopyTypes, clamp, coveredArea, describeDesign, limits } from "@/lib/design";
import { ButtonChoices, ColorChoices } from "./Choices";
import BuildingScene from "./scene/BuildingScene";

const buildingOptions = buildings.map(({ slug, name }) => ({ id: slug, label: name }));

export function DesignStudio({ startBuilding = "apartments", startType }) {
  const start = findBuilding(startBuilding) ?? buildings[0];
  const knownType = canopyTypes.some((item) => item.id === startType);

  // Everything the visitor can choose lives in this one object.
  const [design, setDesign] = useState({
    building: start.slug,
    type: knownType ? startType : start.design.type,
    finish: "Black",
    fabric: "Red and white",
    width: start.design.width,
    reach: start.design.reach,
    quantity: "1",
  });

  const update = (changes) => setDesign((current) => ({ ...current, ...changes }));

  // Picking a building also resets the type and size to suit it.
  function chooseBuilding(slug) {
    const { type, width, reach } = findBuilding(slug).design;
    update({ building: slug, type, width, reach });
  }

  // These are worked out from the state, so they can never be out of step with it.
  const isFabric = design.type === "Fabric";
  const finished = {
    type: design.type,
    width: design.width,
    reach: design.reach,
    colorName: isFabric ? design.fabric : design.finish,
    quantity: clamp(design.quantity, limits.quantity),
  };
  const description = describeDesign(finished);
  const area = coveredArea(finished).toLocaleString("en-US");
  const quoteLink = `/quote?${new URLSearchParams({ building: design.building, design: description })}`;

  return (
    <div className="container studio">
      <div className="studio-drawing">
        <BuildingScene
          building={design.building}
          type={finished.type}
          colorName={finished.colorName}
          width={finished.width}
          reach={finished.reach}
        />
      </div>
      <div className="studio-controls">
        <ButtonChoices
          label="Building"
          name="building"
          options={buildingOptions}
          value={design.building}
          onChange={chooseBuilding}
        />
        <ButtonChoices
          label="Type"
          name="type"
          options={canopyTypes}
          value={design.type}
          onChange={(type) => update({ type })}
        />
        {isFabric ? (
          <ColorChoices
            label="Fabric"
            name="fabric"
            colors={fabrics}
            value={design.fabric}
            onChange={(fabric) => update({ fabric })}
          />
        ) : (
          <ColorChoices
            label="Finish"
            name="finish"
            colors={finishes}
            value={design.finish}
            onChange={(finish) => update({ finish })}
          />
        )}
        <div className="field">
          <label htmlFor="width">Width: {design.width} ft</label>
          <input
            id="width"
            type="range"
            {...limits.width}
            value={design.width}
            onChange={(event) => update({ width: Number(event.target.value) })}
          />
        </div>
        <div className="field">
          <label htmlFor="reach">Distance out from the wall: {design.reach} ft</label>
          <input
            id="reach"
            type="range"
            {...limits.reach}
            value={design.reach}
            onChange={(event) => update({ reach: Number(event.target.value) })}
          />
        </div>
        <div className="field">
          <label htmlFor="quantity">How many like this?</label>
          <input
            id="quantity"
            type="number"
            inputMode="numeric"
            {...limits.quantity}
            value={design.quantity}
            onChange={(event) => update({ quantity: event.target.value })}
          />
        </div>
        <div className="studio-summary">
          <p>
            {description}. Covers about {area} sq ft{finished.quantity > 1 && " in total"}.
          </p>
          <Link className="button" href={quoteLink}>
            Use this design in my quote
          </Link>
          <p className="small">
            Illustration, not to scale. Fabrics shown are samples; ask about other colors.
          </p>
        </div>
      </div>
    </div>
  );
}

// Reads starting choices from the address, such as /design?building=warehouses&type=Fabric
export default function DesignStudioFromLink() {
  const params = useSearchParams();
  return (
    <DesignStudio
      startBuilding={params.get("building") ?? undefined}
      startType={params.get("type") ?? undefined}
    />
  );
}
