// Metal finishes have one color. Fabrics have two, so they can be striped.
export const finishes = [
  { name: "Black", color: "#25292c" },
  { name: "Dark bronze", color: "#4b3b31" },
  { name: "Charcoal", color: "#5b646a" },
  { name: "Silver", color: "#aeb8be" },
  { name: "White", color: "#eef1f2" },
  { name: "Deep blue", color: "#1d5079" },
  { name: "Brick red", color: "#a8321d" },
  { name: "Forest green", color: "#2c5a45" },
];

export const fabrics = [
  { name: "Red and white", color: "#cf3420", stripe: "#fffaf2" },
  { name: "Green and white", color: "#1d4a39", stripe: "#f6f6f1" },
  { name: "Blue and white", color: "#1d5c8a", stripe: "#f5fafc" },
  { name: "Black", color: "#22222a", stripe: "#22222a" },
  { name: "Navy", color: "#17344f", stripe: "#17344f" },
  { name: "Sand", color: "#d3bd97", stripe: "#d3bd97" },
];

// CSS backgrounds for the color samples.
export function swatchBackground(item, stripeWidth = 8) {
  if (item.stripe) {
    return `repeating-linear-gradient(90deg, ${item.color} 0 ${stripeWidth}px, ${item.stripe} ${stripeWidth}px ${stripeWidth * 2}px)`;
  }
  return `linear-gradient(115deg, #ffffff38, #fff0 55%, #0000001f), ${item.color}`;
}
