// Small shapes shared by the building drawings.
export const GROUND = 430; // y position of the ground line
export const INK = "#0c2d45"; // color used for shadows

// [0, 1, 2, ...] handy for drawing repeated shapes
export const range = (count) => Array.from({ length: count }, (_, i) => i);

export function Glass({ x, y, width, height, frame = "#26343d", panes = 1 }) {
  return (
    <>
      <rect x={x} y={y} width={width} height={height} fill="#476f87" />
      <path d={`M${x} ${y}h${width * 0.5}L${x + width * 0.18} ${y + height}H${x}z`} fill="#7aa3b8" />
      <rect x={x} y={y} width={width} height={height} fill="none" stroke={frame} strokeWidth="5" />
      {range(panes - 1).map((i) => (
        <path key={i} d={`M${x + (width * (i + 1)) / panes} ${y}v${height}`} stroke={frame} strokeWidth="4" />
      ))}
    </>
  );
}

export function Shrub({ x, y }) {
  return (
    <>
      <path d={`M${x - 30} ${y}c-8-22 8-30 16-24 4-14 26-14 30 0 14-4 22 10 14 24z`} fill="#4f7d52" />
      <path d={`M${x + 4} ${y}c10-8 12-22 12-24 14-4 22 10 14 24z`} fill="#3a6340" />
    </>
  );
}

// A pale building in the distance.
export function Neighbor({ x, y, width, color, windowColor }) {
  const rows = Math.ceil((GROUND - 40 - (y + 16)) / 30);
  const columns = Math.ceil((width - 26) / 24);
  return (
    <>
      <rect x={x} y={y} width={width} height={GROUND - y} fill={color} />
      {range(rows).map((row) =>
        range(columns).map((column) => (
          <rect
            key={`${row}-${column}`}
            x={x + 12 + column * 24}
            y={y + 16 + row * 30}
            width="11"
            height="15"
            fill={windowColor}
          />
        )),
      )}
    </>
  );
}
