import { states } from "@/data/site";
import { usCharlotte, usOtherStates, usRangeCircle, usServedStates } from "@/data/mapShapes";

export default function StatesServed() {
  return (
    <div className="container two-columns states-served">
      <div className="stack">
        <h2>Proudly serving five states</h2>
        <ul className="state-list">
          {states.map((state) => (
            <li key={state}>{state}</li>
          ))}
        </ul>
        <p>
          The circle marks our 150-mile range from Charlotte. We work in the parts of each state that fall
          inside it.
        </p>
      </div>
      <svg
        className="us-map"
        viewBox="0 0 975 610"
        role="img"
        aria-label={`Map of the United States with ${states.join(", ")} highlighted and a 150-mile circle around Charlotte`}
      >
        <path className="us-other" d={usOtherStates} />
        {usServedStates.map((state) => (
          <path key={state.name} className="us-served" d={state.path}>
            <title>{state.name}</title>
          </path>
        ))}
        <path className="us-range" d={usRangeCircle} />
        <circle className="us-charlotte" cx={usCharlotte.x} cy={usCharlotte.y} r="5" />
      </svg>
    </div>
  );
}
