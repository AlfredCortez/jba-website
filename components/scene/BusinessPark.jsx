import { GROUND, Glass, INK, Neighbor, Shrub } from "./parts";

function Building() {
  return (
    <>
      <rect x="20" y="96" width="760" height={GROUND - 96} fill="#e7e3da" />
      <rect x="20" y="96" width="760" height="30" fill="#7c8a93" />
      <rect x="14" y="88" width="772" height="10" fill="#4c5a63" />
      <rect x="270" y="70" width="260" height={GROUND - 70} fill="#cfc8ba" />
      <rect x="262" y="62" width="276" height="11" fill="#4c5a63" />
      <rect x="530" y="73" width="16" height={GROUND - 73} fill={INK} opacity=".12" />
      <path d={`M145 126V${GROUND}M655 126V${GROUND}`} stroke="#c9c3b5" strokeWidth="3" />
      <text x="400" y="142" textAnchor="middle" className="scene-text" fontSize="27" fill="#12405f">
        Building 4
      </text>
      <Glass x={46} y={272} width={82} height={104} />
      <Glass x={164} y={272} width={88} height={104} />
      <Glass x={550} y={272} width={88} height={104} />
      <Glass x={674} y={272} width={82} height={104} />
      <Glass x={300} y={262} width={200} height={GROUND - 264} panes={4} />
      <path d="M392 352v28M408 352v28" stroke="#dfe6ea" strokeWidth="3" />
    </>
  );
}

const Background = () => <Neighbor x={800} y={250} width={120} color="#a3bac7" windowColor="#c7dbe5" />;

const Foreground = () => [70, 208, 594, 732].map((x) => <Shrub key={x} x={x} y={GROUND + 3} />);

export default {
  wallY: 236,
  sidewalk: "#d3d8da",
  label: "business park building",
  Background,
  Building,
  Foreground,
};
