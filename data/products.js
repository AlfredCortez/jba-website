// Pages at /products/<slug>.
export const products = [
  {
    slug: "aluminum",
    title: "Aluminum canopies",
    intro: "Solid, low-upkeep cover for entrances, docks, walkways, break areas and equipment.",
    photo: {
      file: "break1",
      alt: "Black-framed aluminum canopy along an industrial building",
      position: "50% 66%",
    },
    designType: "On posts",
    uses: [
      ["Break areas and walkways", "Post-supported roofs that give people a dry place to sit or walk."],
      ["Equipment", "Freestanding covers over pumps, controls and anything else that lives outdoors."],
      ["Docks and entrances", "Wall-hung or sloped cover, one opening or dozens."],
    ],
    choices: [
      ["Type", "Flat, sloped, louvered, on posts or freestanding."],
      ["Finish", "Black, dark bronze, charcoal, silver, white, deep blue, brick red or forest green."],
      ["Drainage", "Where gutters and downspouts run, so water ends up in the right place."],
    ],
    samples: {
      kind: "finishes",
      title: "Finishes",
      text: "Ask about others if you need to match existing metal.",
    },
    note: "Commercial canopies often need a permit, and some need engineered drawings. Settle who handles each before work starts.",
  },
  {
    slug: "fabric",
    title: "Fabric awnings",
    intro: "Color, shape and your name over the door, for apartments, storefronts and homes.",
    photo: {
      file: "lobby",
      alt: "Curved black fabric awning with a logo over an apartment entrance",
      position: "50% 47%",
    },
    designType: "Fabric",
    uses: [
      ["Front entrances", "A shaped awning with your logo tells people they're in the right place."],
      ["Storefronts and windows", "Shade the glass and add color people notice from the street."],
      ["Homes", "Patios, doors, windows and garages."],
    ],
    choices: [
      ["Shape", "Straight, sloped or curved, on a permanent frame."],
      ["Fabric", "Stripes or solids, matched to your brand or trim."],
      ["Lettering", "A logo or name on the face or the front edge."],
    ],
    samples: {
      kind: "fabrics",
      title: "Sample fabrics",
      text: "A few common looks. Ask about other colors and patterns.",
    },
    note: "Logos and lettering can fall under local sign rules, so check with your city. Want an awning that opens and closes? We install retractables by request, so just ask.",
  },
];

export const findProduct = (slug) => products.find((product) => product.slug === slug);

// The six types on /products. An entry has a job photo, or a drawing until there is one.
export const coverTypes = [
  {
    title: "Canopy on posts",
    photo: { file: "break3", position: "50% 66%" },
    text: "Posts carry the front edge, so it can reach further from the wall.",
    goodFor: "break areas and walkways",
  },
  {
    title: "Freestanding cover",
    photo: { file: "equip2", position: "50% 36%" },
    text: "A roof on its own four posts, not attached to the building.",
    goodFor: "pumps, generators and other outdoor equipment",
  },
  {
    title: "Flat canopy",
    drawing: "apartments",
    text: "A level roof hung from the wall on rods, with no posts in the way.",
    goodFor: "lobbies and suite entrances",
  },
  {
    title: "Sloped awning",
    drawing: "warehouses",
    text: "A pitched metal roof that throws water forward and covers long runs.",
    goodFor: "loading docks and side doors",
  },
  {
    title: "Louvered cover",
    photo: { file: "pergola", position: "50% 42%" },
    text: "Open blades that cut the sun but let air and smoke through. Shade, not rain cover.",
    goodFor: "courtyards, grill areas and office windows",
  },
  {
    title: "Fabric awning",
    photo: { file: "lobby", position: "50% 47%" },
    text: "Stripes, solids, curves and logos on a permanent frame.",
    goodFor: "front entrances, storefronts and homes",
  },
];
