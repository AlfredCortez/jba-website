// `label` says where the name sits next to its dot. Cities without one are listed but not drawn.
// `wideOnly` cities are left off the small phone map so the names don't collide.
const places = [
  { name: "Asheville", state: "NC", lat: 35.595, lon: -82.551, label: "above" },
  { name: "Augusta", state: "GA", lat: 33.47, lon: -81.975, label: "above" },
  { name: "Boone", state: "NC", lat: 36.217, lon: -81.675 },
  { name: "Chapel Hill", state: "NC", lat: 35.913, lon: -79.056 },
  { name: "Columbia", state: "SC", lat: 34.001, lon: -81.035, label: "left" },
  { name: "Concord", state: "NC", lat: 35.409, lon: -80.58 },
  { name: "Durham", state: "NC", lat: 35.994, lon: -78.899 },
  { name: "Fayetteville", state: "NC", lat: 35.053, lon: -78.878, label: "above" },
  { name: "Florence", state: "SC", lat: 34.195, lon: -79.763, label: "above" },
  { name: "Gastonia", state: "NC", lat: 35.262, lon: -81.187 },
  { name: "Greensboro", state: "NC", lat: 36.073, lon: -79.792, label: "right", wideOnly: true },
  { name: "Greenville", state: "SC", lat: 34.853, lon: -82.394, label: "above" },
  { name: "Hickory", state: "NC", lat: 35.733, lon: -81.341, label: "left", wideOnly: true },
  { name: "High Point", state: "NC", lat: 35.956, lon: -80.005 },
  { name: "Johnson City", state: "TN", lat: 36.313, lon: -82.353, label: "above", wideOnly: true },
  { name: "Martinsville", state: "VA", lat: 36.692, lon: -79.873, label: "above" },
  { name: "Raleigh", state: "NC", lat: 35.78, lon: -78.638, label: "below" },
  { name: "Rock Hill", state: "SC", lat: 34.925, lon: -81.025, label: "below", wideOnly: true },
  { name: "Spartanburg", state: "SC", lat: 34.95, lon: -81.932 },
  { name: "Winston-Salem", state: "NC", lat: 36.1, lon: -80.244, label: "left" },
];

const charlotte = { lat: 35.227, lon: -80.843 };
const MILES_PER_DEGREE_LAT = 69;
const MILES_PER_DEGREE_LON = 56.5; // shorter than latitude this far north of the equator

// Turn latitude and longitude into miles north and east of Charlotte.
export const cities = places.map((place) => {
  const north = (place.lat - charlotte.lat) * MILES_PER_DEGREE_LAT;
  const east = (place.lon - charlotte.lon) * MILES_PER_DEGREE_LON;
  return { ...place, north, east, miles: Math.round(Math.hypot(north, east)) };
});
