import { GROUND, Glass, INK, Neighbor, Shrub, range } from "./parts";

const STONE = "#f0e9dc";

function Building() {
  const brickRows = range(Math.ceil((GROUND - 32) / 11));
  return (
    <>
      <rect x="100" y="18" width="600" height={GROUND - 18} fill="#a95a43" />
      {brickRows.map((row) => (
        <path
          key={row}
          d={`M100 ${32 + row * 11}H700`}
          stroke="#96503c"
          strokeWidth="1.3"
          strokeDasharray="20 2.5"
          strokeDashoffset={row % 2 ? 11 : 0}
        />
      ))}
      <rect x="600" y="18" width="100" height={GROUND - 18} fill={INK} opacity=".1" />
      <rect x="90" y="4" width="620" height="16" fill="#e6ddcc" />
      <rect x="90" y="20" width="620" height="5" fill="#7b3b2a" />
      {[44, 112, 180].map((y) =>
        range(6).map((i) => {
          const x = 128 + i * 96;
          return (
            <g key={`${y}-${i}`}>
              <Glass x={x} y={y} width={64} height={44} frame={STONE} panes={2} />
              <rect x={x - 7} y={y + 47} width="78" height="6" fill="#e6ddcc" />
            </g>
          );
        }),
      )}
      <rect x="100" y={GROUND - 14} width="600" height="14" fill="#7d8488" />
      <Glass x={130} y={318} width={130} height={76} frame={STONE} panes={3} />
      <Glass x={540} y={318} width={130} height={76} frame={STONE} panes={3} />
      {/* Front door */}
      <rect x="318" y="304" width="164" height={GROUND - 304} fill="#2a2f33" />
      <Glass x={326} y={312} width={38} height={GROUND - 314} />
      <Glass x={368} y={312} width={64} height={GROUND - 314} panes={2} />
      <Glass x={436} y={312} width={38} height={GROUND - 314} />
      <path d="M395 366v26M405 366v26" stroke="#dfe6ea" strokeWidth="3" />
    </>
  );
}

function Background() {
  return (
    <>
      <Neighbor x={-66} y={170} width={170} color="#a3bac7" windowColor="#c7dbe5" />
      <Neighbor x={696} y={110} width={150} color="#93adbb" windowColor="#bdd3de" />
    </>
  );
}

function Foreground() {
  return [292, 508].map((x) => (
    <g key={x}>
      <rect x={x - 15} y={GROUND - 14} width="30" height="24" fill="#3a444a" />
      <g transform={`translate(${x} ${GROUND - 13}) scale(.62)`}>
        <Shrub x={0} y={0} />
      </g>
    </g>
  ));
}

export default {
  wallY: 284,
  sidewalk: "#d3d8da",
  label: "city apartment building",
  Background,
  Building,
  Foreground,
};
