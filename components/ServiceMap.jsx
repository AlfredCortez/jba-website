import { useId } from "react";
import { cities } from "@/data/cities";
import { regionOther, regionServed } from "@/data/mapShapes";

const RANGE = 150; // miles

// State abbreviations, placed in miles north and east of Charlotte
const stateLabels = (wide) => [
  ["NC", 67, 18],
  ["SC", wide ? 26 : -28, -55],
  ["VA", -18, 113],
  ["TN", -120, 61],
  ["GA", -109, -91],
];

const labelStyle = {
  above: { dx: 0, dy: -9, textAnchor: "middle" },
  below: { dx: 0, dy: 18, textAnchor: "middle" },
  right: { dx: 8, dy: 4.5, textAnchor: "start" },
  left: { dx: -8, dy: 4.5, textAnchor: "end" },
};

function MapDrawing({ size, wide, className }) {
  const id = useId();
  const center = size / 2;
  const radius = center - 16;
  const scale = radius / RANGE; // drawing units per mile
  const x = (east) => center + east * scale;
  const y = (north) => center - north * scale; // SVG counts down the page, maps count up

  const land = (served, other) => (
    <g
      transform={`translate(${center} ${center}) scale(${scale})`}
      stroke="#fff"
      strokeWidth={1.5 / scale}
      strokeLinejoin="round"
    >
      <path d={regionOther} fill={other} />
      <path d={regionServed} fill={served} />
    </g>
  );

  const distance = (east, north, miles, fill) => (
    <g key={miles}>
      <rect x={x(east) - 28} y={y(north) - 11} width="56" height="22" rx="11" fill={fill} />
      <text x={x(east)} y={y(north) + 4.5} textAnchor="middle" fontSize="13">
        {miles} mi
      </text>
    </g>
  );

  return (
    <svg
      className={className}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label="Map of the Carolinas, Georgia, Tennessee and Virginia showing cities within 150 miles of Charlotte"
      fontSize="13.5"
      fontWeight="600"
      fill="#fff"
    >
      <defs>
        <clipPath id={id}>
          <circle cx={center} cy={center} r={radius} />
        </clipPath>
      </defs>
      {/* Pale map first, then the same map in dark colors, cut to the circle */}
      <rect width={size} height={size} fill="#e9f0f4" />
      {land("#b9c8d2", "#d3dce2")}
      <g clipPath={`url(#${id})`}>
        <rect width={size} height={size} fill="#c3dbe8" />
        {land("#17364c", "#6c8292")}
      </g>
      <g fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.3" strokeDasharray="4 5">
        <circle cx={center} cy={center} r={50 * scale} />
        <circle cx={center} cy={center} r={100 * scale} />
      </g>
      <circle cx={center} cy={center} r={radius} fill="none" stroke="#b92f1d" strokeWidth="3" />
      {stateLabels(wide).map(([name, east, north]) => (
        <text
          key={name}
          x={x(east)}
          y={y(north) + 7}
          textAnchor="middle"
          className="scene-text"
          fontSize={wide ? 20 : 16}
          fillOpacity=".55"
        >
          {name}
        </text>
      ))}
      {distance(43.3, -25, 50, "#2c4e66")}
      {distance(90, -43.6, 100, "#2c4e66")}
      {distance(0, -150, 150, "#b92f1d")}
      {cities
        .filter((city) => city.label && (wide || !city.wideOnly))
        .map((city) => {
          const { dx, dy, textAnchor } = labelStyle[city.label];
          return (
            <g key={city.name}>
              <circle cx={x(city.east)} cy={y(city.north)} r="4" />
              <text x={x(city.east) + dx} y={y(city.north) + dy} textAnchor={textAnchor}>
                {city.name}
              </text>
            </g>
          );
        })}
      <text x={center} y={center - 15} textAnchor="middle" fontSize="16.5" fontWeight="700">
        Charlotte
      </text>
      <circle cx={center} cy={center} r="7.5" fill="#d8432d" stroke="#fff" strokeWidth="2.5" />
    </svg>
  );
}

// Two sizes are drawn and CSS shows the one that fits, so the map needs no browser JavaScript.
export default function ServiceMap() {
  return (
    <div className="service-map">
      <MapDrawing size={530} wide className="map-wide" />
      <MapDrawing size={334} className="map-narrow" />
    </div>
  );
}
