// One entry per building type. Each becomes a page at /buildings/<slug>,
// and `design` holds the starting point for the design tool.
export const buildings = [
  {
    slug: "apartments",
    name: "City apartments",
    quoteOption: "City apartments",
    title: "Shade for city apartments",
    intro: "From a logo awning over the front door to louvers above the courtyard grills.",
    photo: {
      file: "lobby",
      alt: "Black fabric awning with a logo over an apartment entrance",
      position: "50% 47%",
    },
    card: {
      title: "City apartments",
      text: "Branded entrance awnings, covered walkways and louvered shade over the courtyard grills.",
      photo: {
        file: "lobby",
        alt: "Black fabric awning over an apartment building entrance",
        position: "50% 48%",
      },
    },
    design: { type: "Flat", finish: "Black", width: 16, reach: 7 },
    uses: [
      ["Main entrances", "A fabric awning with your logo, or a clean metal canopy."],
      ["Courtyards and grill areas", "Louvered covers that shade people and let smoke out."],
      ["Walkways and mail areas", "Post-supported cover between buildings, parking and shared spaces."],
    ],
    choices: [
      ["Type and reach", "Flat with hanging rods keeps the sidewalk clear. Posts allow a longer cover."],
      ["Finish", "Match window frames and railings, or pick a fabric that carries your brand."],
      ["Number and phasing", "One entrance now, or every door on the property in stages."],
    ],
    note: "A canopy that hangs over a public sidewalk can need city approval as well as a building permit. Allow time for it.",
  },
  {
    slug: "warehouses",
    name: "Warehouse",
    quoteOption: "Warehouse",
    title: "Shade for warehouses",
    intro: "Keep rain and sun off dock doors, outdoor equipment and the people working around them.",
    photo: {
      file: "equip1",
      alt: "Aluminum cover over outdoor equipment at a brick facility",
      position: "50% 34%",
    },
    card: {
      title: "Warehouses",
      text: "Cover for dock doors, staff entrances and the equipment that has to live outside.",
      photo: {
        file: "equip2",
        alt: "Aluminum cover on four posts over outdoor equipment at a brick building",
        position: "50% 36%",
      },
    },
    design: { type: "Sloped", finish: "Deep blue", width: 36, reach: 8 },
    uses: [
      ["Loading docks", "One long canopy across a run of doors, or one per door."],
      ["Staff and driver entrances", "Cover where people badge in or wait on paperwork."],
      ["Outdoor equipment", "Freestanding covers over pumps, controls and generators."],
    ],
    choices: [
      ["Clearance height", "Set around your tallest trailer and how trucks back in."],
      ["Slope and drainage", "So water runs away from the dock, not onto it."],
      ["Reach", "How far the cover extends past the dock face."],
    ],
    note: "Metal panel walls often need the canopy fixed to the frame behind them, not the panel. We check this when we measure.",
  },
  {
    slug: "parks",
    name: "Business park",
    quoteOption: "Business park",
    title: "Shade for business parks",
    intro: "Covered break areas and matching entrances, from one suite to every side of the building.",
    photo: {
      file: "break3",
      alt: "Aluminum canopy over a break area at an industrial building",
      position: "50% 68%",
    },
    card: {
      title: "Industrial business parks",
      text: "Break areas and suite entrances. We've covered every side of a large industrial park building.",
      photo: {
        file: "break2",
        alt: "White aluminum roof with black posts along an industrial building",
        position: "50% 68%",
      },
    },
    design: { type: "Flat", finish: "Brick red", width: 19, reach: 7 },
    uses: [
      ["Suite entrances", "The same canopy repeated across tenants and buildings."],
      ["Sunny office windows", "Louvered sunshades cut glare while still letting daylight in."],
      ["Break areas and walkways", "A dry place to eat lunch, or to get from the lot to the door."],
    ],
    choices: [
      ["A standard canopy", "Choose one type and finish, then repeat it as suites turn over."],
      ["Finish", "Match your property colors or the existing storefront metal."],
      ["Schedule", "One building at a time, around tenants and deliveries."],
    ],
    note: "Check leases and property standards first. They may say who pays for canopies and who approves changes to the outside.",
  },
];

export const findBuilding = (slug) => buildings.find((building) => building.slug === slug);
