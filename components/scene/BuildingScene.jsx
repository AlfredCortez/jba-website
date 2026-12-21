import { fabrics, finishes } from "@/data/colors";
import { findBuilding } from "@/data/buildings";
import Canopy, { canopyShape } from "./Canopy";
import apartments from "./Apartments";
import warehouses from "./Warehouse";
import parks from "./BusinessPark";
import { GROUND, INK } from "./parts";

const drawings = { apartments, warehouses, parks };

const SKYLINE = `M-1500 ${GROUND}V330h130v-50h90v70h160v-40h110v60h150v-90h70v60h170v-30h90v70h190V280h60v60h100v-30h90v80H900V250h70v70h110v-50h90v80h160v-60h120v70h200v-50h160v80h700V${GROUND}z`;

// Draws a building with a canopy on it. Anything left out uses that building's defaults.
export default function BuildingScene({ building, ...choices }) {
  const { type, colorName, width, reach } = {
    ...findBuilding(building).design,
    colorName: findBuilding(building).design.finish,
    ...choices,
  };
  const colors = type === "Fabric" ? fabrics : finishes;
  const color = colors.find((item) => item.name === colorName) ?? colors[0];

  const { wallY, sidewalk, label, Background, Building, Foreground } = drawings[building];
  const shape = canopyShape({ wallY, width, reach, type });
  const cover = type === "Fabric" ? "fabric awning" : `aluminum canopy, ${type.toLowerCase()} type,`;

  // SVG paints in order: what comes later sits on top.
  return (
    <svg
      viewBox="0 -10 800 505"
      role="img"
      aria-label={`Drawing of a ${color.name.toLowerCase()} ${cover} on a ${label}`}
    >
      <circle cx="742" cy="24" r="30" fill="#fff6cf" />
      <path d={SKYLINE} fill="#bcd8e6" />
      <Background />
      <rect x="-2000" y={GROUND} width="5000" height="3000" fill="#aab4b9" />
      <Building />
      <rect x="-2000" y={GROUND} width="5000" height="20" fill={sidewalk} />
      <rect x="-2000" y={GROUND + 20} width="5000" height="4" fill="#8b969c" />
      {/* Shade on the wall, then on the ground */}
      <rect
        x={shape.back(0)}
        y={shape.frontY}
        width={shape.halfBack * 2}
        height={GROUND - shape.frontY}
        fill={INK}
        opacity={type === "Louvered" ? 0.13 : 0.24}
      />
      <path
        d={`M${shape.back(0)} ${GROUND}h${shape.halfBack * 2}l${shape.spread} ${8 + reach * 2.5}H${shape.front(0)}z`}
        fill={INK}
        opacity=".22"
      />
      <Canopy shape={shape} type={type} color={color} reach={reach} />
      <Foreground />
    </svg>
  );
}
