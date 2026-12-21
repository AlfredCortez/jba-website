import { GROUND, INK, range } from "./parts";

const CENTER = 400;
const ROOF_DEPTH = { Flat: 19, "On posts": 19, Sloped: 10, Louvered: 11 };

// Work out where the canopy's edges sit. `width` and `reach` are in feet.
export function canopyShape({ wallY, width, reach, type }) {
  const halfBack = width * 8; // 1 foot = 16 drawing units, so half is 8
  const spread = reach * 2.2; // the front edge looks wider because it is closer
  const halfFront = halfBack + spread;
  const isPitched = type === "Sloped" || type === "Fabric";
  const frontY = wallY + (isPitched ? 16 + reach * 6 : reach * 3.2);

  return {
    wallY,
    frontY,
    spread,
    halfBack,
    halfFront,
    // Points along the back and front edges, from 0 (left) to 1 (right)
    back: (t) => CENTER - halfBack + 2 * halfBack * t,
    front: (t) => CENTER - halfFront + 2 * halfFront * t,
    supports: Math.max(2, Math.round(halfBack / 62) + 1),
    top: `M${CENTER - halfBack} ${wallY}H${CENTER + halfBack}L${CENTER + halfFront} ${frontY}H${CENTER - halfFront}Z`,
  };
}

function FrontEdge({ shape, color, depth }) {
  const x = shape.front(0);
  const width = shape.halfFront * 2;
  return (
    <>
      <rect x={x} y={shape.frontY} width={width} height={depth} fill={color} />
      <rect x={x} y={shape.frontY} width={width} height="2.5" fill="#fff" opacity=".45" />
      <rect x={x} y={shape.frontY + depth - 4} width={width} height="4" fill="#000" opacity=".28" />
    </>
  );
}

function Posts({ shape, color, reach }) {
  const last = shape.supports - 1;
  const bottom = GROUND + 12 + reach * 2;
  return range(shape.supports).map((i) => {
    const x = shape.front((i + (0.04 * (last - 2 * i)) / last) / last);
    return (
      <g key={i}>
        <rect x={x - 5} y={shape.frontY} width="10" height={bottom - shape.frontY} fill={color} />
        <rect x={x + 1} y={shape.frontY} width="4" height={bottom - shape.frontY} fill="#000" opacity=".25" />
        <rect x={x - 9} y={bottom - 3} width="18" height="5" fill="#7d878d" />
      </g>
    );
  });
}

function HangingRods({ shape, color }) {
  const last = shape.supports - 1;
  return range(shape.supports).map((i) => {
    const t = shape.supports === 2 ? [0.1, 0.9][i] : (i + 0.3 * (1 - (2 * i) / last)) / last;
    const wallX = shape.back(t);
    const frontX = shape.front(t);
    return (
      <g key={i}>
        <path
          d={`M${wallX} ${shape.wallY - 42}L${frontX} ${shape.frontY + 3}`}
          stroke="#1b2226"
          strokeWidth="3.2"
        />
        <rect x={wallX - 5} y={shape.wallY - 49} width="10" height="13" fill={color} stroke="#00000055" />
        <circle cx={frontX} cy={shape.frontY + 3} r="3.5" fill="#1b2226" />
      </g>
    );
  });
}

function MetalRoof({ shape, color, shine }) {
  const seams = Math.round(shape.halfBack / 9);
  return (
    <>
      <path d={shape.top} fill={color} />
      <path d={shape.top} fill="#fff" opacity={shine} />
      {range(seams + 1).map((i) => {
        const back = shape.back(i / seams);
        const front = shape.front(i / seams);
        return (
          <g key={i}>
            <path
              d={`M${back} ${shape.wallY}L${front} ${shape.frontY}`}
              stroke="#000"
              strokeOpacity=".26"
              strokeWidth="1.6"
            />
            <path
              d={`M${back + 1.6} ${shape.wallY}L${front + 1.6} ${shape.frontY}`}
              stroke="#fff"
              strokeOpacity=".3"
              strokeWidth="1.2"
            />
          </g>
        );
      })}
    </>
  );
}

function Louvers({ shape, color, reach }) {
  const blades = Math.max(4, Math.round(reach * 0.9) + 2);
  const last = shape.supports - 1;
  return (
    <>
      <path d={shape.top} fill={INK} opacity=".28" />
      {range(blades + 1).map((i) => {
        const t = i / blades;
        const half = shape.halfBack + shape.spread * t;
        const y = shape.wallY + (shape.frontY - shape.wallY) * t - 1.5;
        return (
          <g key={i}>
            <rect x={CENTER - half} y={y} width={half * 2} height={2.5 + t} fill={color} />
            <rect x={CENTER - half} y={y} width={half * 2} height="1" fill="#fff" opacity=".5" />
          </g>
        );
      })}
      {range(shape.supports).map((i) => (
        <path
          key={i}
          d={`M${shape.back(i / last)} ${shape.wallY}L${shape.front(i / last)} ${shape.frontY + 6}`}
          stroke={color}
          strokeWidth="5"
        />
      ))}
    </>
  );
}

function FabricCover({ shape, color, stripe }) {
  const edge = 18;
  // An odd number of stripes, so both ends match
  const stripes = Math.max(5, Math.round(shape.halfBack / 11) | 1);
  const stripeWidth = (shape.halfFront * 2) / stripes;
  return (
    <>
      {range(stripes).map((i) => {
        const fill = i % 2 ? stripe : color;
        return (
          <path
            key={i}
            d={`M${shape.back(i / stripes)} ${shape.wallY}H${shape.back((i + 1) / stripes)}L${shape.front((i + 1) / stripes)} ${shape.frontY}v${edge}h${-stripeWidth}v${-edge}Z`}
            fill={fill}
            stroke={fill}
            strokeWidth=".5"
          />
        );
      })}
      <rect
        x={shape.front(0)}
        y={shape.frontY}
        width={shape.halfFront * 2}
        height={edge}
        fill={INK}
        opacity=".2"
      />
      <path
        d={`M${CENTER} ${shape.wallY}H${shape.back(1)}L${shape.front(1)} ${shape.frontY}H${CENTER}z`}
        fill={INK}
        opacity=".08"
      />
      <path d={shape.top} fill="#fff" opacity=".07" />
    </>
  );
}

// Chooses the right pieces for the type of canopy.
export default function Canopy({ shape, type, color, reach }) {
  if (type === "Fabric") {
    return <FabricCover shape={shape} color={color.color} stripe={color.stripe} />;
  }
  return (
    <>
      {type === "On posts" && <Posts shape={shape} color={color.color} reach={reach} />}
      {type === "Louvered" ? (
        <Louvers shape={shape} color={color.color} reach={reach} />
      ) : (
        <MetalRoof shape={shape} color={color.color} shine={type === "Sloped" ? 0.14 : 0.3} />
      )}
      <FrontEdge shape={shape} color={color.color} depth={ROOF_DEPTH[type]} />
      {type === "Flat" && <HangingRods shape={shape} color={color.color} />}
    </>
  );
}
