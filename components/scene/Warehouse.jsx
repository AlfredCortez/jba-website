import { GROUND, Glass, INK, Neighbor, range } from "./parts";

function DockDoor({ x, number }) {
  return (
    <>
      <rect x={x - 9} y="248" width="158" height={GROUND - 282} fill="#2c3439" />
      <rect x={x} y="256" width="140" height={GROUND - 290} fill="#eff2f3" />
      {range(6).map((i) => (
        <path key={i} d={`M${x} ${276 + i * 20}h140`} stroke="#b7c1c7" strokeWidth="2.5" />
      ))}
      <Glass x={x + 18} y={299} width={28} height={13} />
      <Glass x={x + 94} y={299} width={28} height={13} />
      <text x={x + 70} y="352" textAnchor="middle" className="scene-text" fontSize="32" fill="#12405f">
        {number}
      </text>
      <path d={`M${x + 8} ${GROUND - 30}h16v24h-16zM${x + 116} ${GROUND - 30}h16v24h-16z`} fill="#23292d" />
    </>
  );
}

function Building() {
  return (
    <>
      <rect x="30" y="92" width="740" height={GROUND - 92} fill="#d3dade" />
      {range(53).map((i) => (
        <g key={i}>
          <path d={`M${38 + i * 14} 104V${GROUND - 30}`} stroke="#b3bec5" strokeWidth="3" />
          <path d={`M${41 + i * 14} 104V${GROUND - 30}`} stroke="#eef2f4" strokeWidth="2" />
        </g>
      ))}
      <rect x="22" y="82" width="756" height="20" fill="#12405f" />
      <rect x="22" y="102" width="756" height="5" fill={INK} opacity=".5" />
      <rect x="30" y={GROUND - 34} width="740" height="34" fill="#8c969c" />
      <rect x="30" y={GROUND - 34} width="740" height="4" fill="#b6bfc4" />
      {[150, 330, 510].map((x, i) => (
        <DockDoor key={x} x={x} number={i + 1} />
      ))}
      {/* Staff door */}
      <rect x="692" y="296" width="48" height={GROUND - 296} fill="#12405f" />
      <circle cx="732" cy="366" r="3.5" fill="#eee" />
    </>
  );
}

function Background() {
  return (
    <>
      <Neighbor x={-66} y={250} width={170} color="#a3bac7" windowColor="#c7dbe5" />
      <Neighbor x={696} y={230} width={150} color="#93adbb" windowColor="#bdd3de" />
    </>
  );
}

// Yellow safety posts between the docks
function Foreground() {
  return [138, 310, 490, 662].map((x) => (
    <g key={x}>
      <path d={`M${x - 6} ${GROUND - 18}a6 6 0 0 1 12 0v40h-12z`} fill="#e8b21f" />
      <rect x={x - 6} y={GROUND - 8} width="12" height="7" fill="#23292d" />
    </g>
  ));
}

export default { wallY: 212, sidewalk: "#b9c1c5", label: "warehouse", Background, Building, Foreground };
