// The rules of the design tool, kept apart from React so they are easy to test.
export const canopyTypes = [
  { id: "Flat", label: "Flat", noun: "flat canopy" },
  { id: "Sloped", label: "Sloped", noun: "sloped awning" },
  { id: "Louvered", label: "Louvered", noun: "louvered sunshade" },
  { id: "On posts", label: "On posts", noun: "canopy on posts" },
  { id: "Fabric", label: "Fabric", noun: "fabric awning" },
];

export const limits = {
  width: { min: 6, max: 40 },
  reach: { min: 3, max: 12 },
  quantity: { min: 1, max: 200 },
};

// Keep a typed number inside its limits. Blank or invalid input becomes the minimum.
export function clamp(value, { min, max }) {
  const number = Number.parseInt(value, 10);
  if (Number.isNaN(number)) return min;
  return Math.min(max, Math.max(min, number));
}

export function describeDesign({ type, colorName, width, reach, quantity }) {
  const { noun } = canopyTypes.find((item) => item.id === type);
  const material = type === "Fabric" ? "fabric" : "aluminum";
  return `${quantity} x ${noun}, ${width} ft wide, ${reach} ft out from the wall, ${colorName.toLowerCase()} ${material}`;
}

export function coveredArea({ width, reach, quantity }) {
  return width * reach * quantity;
}
