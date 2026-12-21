"use client";

import { useState } from "react";
import { buildings } from "@/data/buildings";
import { finishes } from "@/data/colors";
import { ButtonChoices, ColorChoices } from "./Choices";
import BuildingScene from "./scene/BuildingScene";

const options = buildings.map(({ slug, name }) => ({ id: slug, label: name }));

// The short version of the design tool on the home page.
export default function ScenePreview() {
  const [building, setBuilding] = useState("apartments");
  const [colorName, setColorName] = useState("Black");

  return (
    <div>
      <div className="drawing">
        <BuildingScene building={building} colorName={colorName} />
      </div>
      <div className="preview-controls">
        <ButtonChoices
          label="Building"
          name="preview-building"
          options={options}
          value={building}
          onChange={setBuilding}
          hideLabel
        />
        <ColorChoices
          label="Finish"
          name="preview-finish"
          colors={finishes}
          value={colorName}
          onChange={setColorName}
          hideLabel
        />
      </div>
    </div>
  );
}
