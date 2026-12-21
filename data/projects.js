// Finished jobs on /projects. To add one, copy a block and put its photos in public/photos.
export const projects = [
  {
    title: "Break area at an industrial building",
    summary:
      "Picnic tables by the parking lot now have a solid roof over them, and the side door next to them has a smaller cover to match.",
    details: [
      ["Type", "Aluminum canopy on posts"],
      ["Look", "Black frame and posts with a light roof, to match the building's dark trim"],
      ["Detail", "Downspouts run down the posts and empty at the curb"],
    ],
    photos: [
      { file: "break3", alt: "Canopy over picnic tables seen from above, next to the parking lot" },
      { file: "break1", alt: "The same canopy from the parking lot, showing black posts and downspouts" },
      { file: "break2", alt: "Top of the canopy showing ribbed white roof panels" },
    ],
  },
  {
    title: "Equipment cover at a brick facility",
    summary:
      "A freestanding cover keeps sun and rain off outdoor pumps and controls, with open sides so crews can still get in to service them.",
    details: [
      ["Type", "Freestanding aluminum cover on four posts"],
      ["Look", "Natural metal, left unpainted"],
      ["Detail", "Wide base plates bolted to the concrete, plus a fabric drop panel along the upper side"],
    ],
    photos: [
      { file: "equip1", alt: "Aluminum cover on four posts over pumps and filters", position: "50% 34%" },
      {
        file: "equip2",
        alt: "The cover from the other side, showing the ribbed underside",
        position: "50% 34%",
      },
      {
        file: "equip3",
        alt: "The finished cover with a grey fabric panel along one side",
        position: "50% 34%",
      },
    ],
  },
  {
    title: "Apartment entrance awning",
    summary:
      "A curved black awning marks the front door of a new apartment building and carries the property's logo.",
    details: [
      ["Type", "Fabric awning on a fixed frame"],
      ["Look", "Solid black with a tone-on-tone logo"],
      ["Detail", "Rods tie the front edge back to the wall, so there are no posts in the entry"],
    ],
    photos: [{ file: "lobby", alt: "Curved black awning with a logo over double entrance doors" }],
  },
  {
    title: "Courtyard grill shade",
    summary:
      "Angled louvers shade the grills and counters in an apartment courtyard while letting smoke and heat out.",
    details: [
      ["Type", "Louvered cover on posts"],
      ["Look", "Dark finish to match the balconies and trim"],
      ["Detail", "Photographed during construction, before the grills were unwrapped"],
    ],
    photos: [{ file: "pergola", alt: "Dark louvered cover above built-in grills in an apartment courtyard" }],
  },
  {
    title: "Double garage awning",
    summary: "One long striped awning runs across both bays of a home garage.",
    details: [
      ["Type", "Fabric awning"],
      ["Look", "Dark green and white stripe with a straight front edge"],
      ["Detail", "A single run across two door openings"],
    ],
    photos: [{ file: "garage", alt: "Green and white striped awning across a two-bay garage" }],
  },
];
