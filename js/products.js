/* Product catalogue — edit names, dimensions, images and copy here.
   Dimensions are length × width × height in millimetres (keep decimals as strings/numbers exactly). */
window.ASHLAND_PRODUCTS = [
  {
    id: "road-kerb",
    name: "Ashland Road Kerb",
    category: "kerbs",
    dims: { l: 800, w: 140, h: 250 },
    image: "assets/images/ashland-road-kerb-block.webp",
    inUseImage: "assets/images/ashland-road-kerb-roadside.webp",
    alt: "Ashland Road Kerb, a long concrete kerb unit with a chamfered top edge",
    description:
      "Long concrete kerb unit with a chamfered top edge for road and landscape edging.",
    shownIn: "Shown on the flyer edging a road beside a planted verge.",
  },
  {
    id: "hb-150",
    name: "Ashland HB 150",
    category: "blocks",
    dims: { l: 400, w: 150, h: 200 },
    image: "assets/images/ashland-hb-150-block.webp",
    inUseImage: "assets/images/ashland-hb-150-site.webp",
    alt: "Hollow concrete block with three cavities on bare soil",
    description: "Three-cell hollow concrete block in the 150 mm width.",
    shownIn:
      "Flyer shows hollow blocks set between reinforcement bars on a building site.",
  },
  {
    id: "hb-230",
    name: "Ashland HB 230",
    category: "blocks",
    dims: { l: 400, w: 230, h: 200 },
    image: "assets/images/ashland-hb-230-block.webp",
    inUseImage: "assets/images/ashland-hb-230-site.webp",
    alt: "Hollow concrete block with three cavities on bare soil",
    description: "Three-cell hollow concrete block in the 230 mm width.",
    shownIn:
      "Flyer shows hollow blocks set between reinforcement bars on a building site.",
  },
  {
    id: "hb-300",
    name: "Ashland HB 300",
    category: "blocks",
    dims: { l: 400, w: 300, h: 200 },
    image: "assets/images/ashland-hb-300-block.webp",
    inUseImage: "assets/images/ashland-hb-300-site.webp",
    alt: "Close view of a hollow concrete block with three cavities",
    description: "Three-cell hollow concrete block in the 300 mm width.",
    shownIn:
      "Flyer shows hollow blocks set between reinforcement bars on a building site.",
  },
  {
    id: "cabro-60",
    name: "Ashland Cabro 60",
    category: "paving",
    dims: { l: 200, w: 100, h: 60 },
    image: "assets/images/ashland-cabro-60-block.webp",
    inUseImage: "assets/images/ashland-cabro-60-driveway 2.webp",
    alt: "Ashland Cabro 60, a rectangular grey concrete paving block",
    description: "Rectangular concrete paving block, 60 mm thick.",
    shownIn: "Flyer shows the block laid as a driveway in front of a gate.",
  },
  {
    id: "cabro-80",
    name: "Ashland Cabro 80",
    category: "paving",
    dims: { l: 200, w: 100, h: 80 },
    image: "assets/images/ashland-cabro-80-block.webp",
    inUseImage: "assets/images/ashland-cabro-80-driveway.webp",
    alt: "Ashland Cabro 80, a rectangular grey concrete paving block",
    description: "Rectangular concrete paving block, 80 mm thick.",
    shownIn: "Flyer shows the block laid as a driveway with kerb edging.",
  },
  {
    id: "uni-60",
    name: "Ashland Uni 60",
    category: "paving",
    dims: { l: 225, w: 112.5, h: 60 },
    image: "assets/images/ashland-uni-60-block.webp",
    inUseImage: "assets/images/ashland-uni-60-illustrative.webp",
    alt: "Ashland Uni 60, a wave-profile grey concrete paving block",
    description:
      "Shaped concrete paving block with a wave profile, 60 mm thick.",
    shownIn: "Flyer shows the block laid as a driveway between kerbs.",
  },
  {
    id: "uni-80",
    name: "Ashland Uni 80",
    category: "paving",
    dims: { l: 225, w: 112.5, h: 80 },
    image: "assets/images/ashland-uni-80-block.webp",
    inUseImage: "assets/images/ashland-uni-80-illustrative.webp",
    alt: "Ashland Uni 80, a wave-profile grey concrete paving block",
    description:
      "Shaped concrete paving block with a wave profile, 80 mm thick.",
    shownIn:
      "Flyer shows the block laid as a driveway beside a raised planter.",
  },
  {
    id: "pavers-60",
    name: "Ashland Pavers 60",
    category: "paving",
    dims: { l: 250, w: 144, h: 60 },
    image: "assets/images/ashland-pavers-60-block.webp",
    inUseImage: "assets/images/ashland-pavers-60-walkway.webp",
    alt: "Ashland Pavers 60, an angular concrete paver",
    description: "Angular-profile concrete paver, 60 mm thick.",
    shownIn:
      "Flyer shows the pavers laid as a garden walkway in a multi-colour pattern.",
  },
  {
    id: "road-channel",
    name: "Ashland Road Channel",
    category: "kerbs",
    dims: { l: 900, w: 130, h: 100 },
    image: "assets/images/ashland-road-channel-block.webp",
    inUseImage: "assets/images/ashland-road-channel-in-use.webp",
    alt: "Ashland Road Channel, a straight precast concrete road channel",
    description: "Straight precast concrete road channel, 100 mm high, for drainage and edge protection.",
    shownIn:
      "Photo shows the road channel installed along a newly paved roadway.",
  }, 
  {
    id: "culvert-450",
    name: "Ashland Culvert 450",
    category: "culverts",
    dims: { l: 1000, w: 450, h: null }, // l = length, w = internal diameter (confirm nominal vs actual with Ashland), h = wall thickness: UNKNOWN until supplied
    image: "assets/images/ashland-culvert-450-block.webp",
    inUseImage: "assets/images/ashland-culvert-450-inuse.webp",
    alt: "Ashland Culvert 450, a precast concrete culvert pipe with a 450 mm internal diameter, at the yard",
    inUseAlt: "Ashland Culvert 450 precast concrete culvert pipes on site",
    description: "Precast concrete culvert, 1000 mm long with a 450 mm internal diameter.",
    shownIn: "Used to carry water under roads, driveways and access points; confirm your site and drainage requirements with us.",
  },
  {
    id: "culvert-600",
    name: "Ashland Culvert 600",
    category: "culverts",
    dims: { l: 1000, w: 600, h: null }, // l = length, w = internal diameter (confirm nominal vs actual with Ashland), h = wall thickness: UNKNOWN until supplied
    image: "assets/images/ashland-culvert-600-block.webp",
    inUseImage: "assets/images/ashland-culvert-600-inuse.webp",
    alt: "Ashland Culvert 600, a precast concrete culvert pipe with a 600 mm internal diameter, at the yard",
    inUseAlt: "Ashland Culvert 600 precast concrete culvert pipes on site",
    description: "Precast concrete culvert, 1000 mm long with a 600 mm internal diameter.",
    shownIn: "Used to carry water under roads, driveways and access points; confirm your site and drainage requirements with us.",
  },
  {
    id: "culvert-900",
    name: "Ashland Culvert 900",
    category: "culverts",
    dims: { l: 1000, w: 900, h: null }, // l = length, w = internal diameter (confirm nominal vs actual with Ashland), h = wall thickness: UNKNOWN until supplied
    image: "assets/images/ashland-culvert-900-block.webp",
    inUseImage: "assets/images/ashland-culvert-900-inuse.webp",
    alt: "Ashland Culvert 900, a precast concrete culvert pipe with a 900 mm internal diameter, at the yard",
    inUseAlt: "Ashland Culvert 900 precast concrete culvert pipes on site",
    description: "Precast concrete culvert, 1000 mm long with a 900 mm internal diameter.",
    shownIn: "Used to carry water under roads, driveways and access points; confirm your site and drainage requirements with us.",
  },
  {
    id: "shallow-drain",
    name: "Ashland Shallow Drain",
    category: "drainage",
    dims: { l: 610, w: 420, h: 130 }, // UNKNOWN: supply length, width and height in mm
    image: "assets/images/ashland-shallow-drain-block.webp",
    inUseImage: "assets/images/ashland-shallow-drain-inuse.webp", // TODO: replace with a site photo
    alt: "Ashland Shallow Drain, a precast concrete drain with a shallow curved channel and flat edges",
    inUseAlt: "Ashland Shallow Drain product photo",
    description: "Precast concrete drain with a shallow, curved channel profile.",
    shownIn: "Product photo only for now. Please confirm your site and drainage requirements with us.",
  },
  {
    id: "ibd",
    name: "Ashland Inverted Block Drain (IBD)",
    category: "drainage",
    dims: { l: 610, w: 470, h: 240 }, // UNKNOWN: supply length, width and height in mm
    image: "assets/images/ashland-ibd-block.webp",
    inUseImage: "assets/images/ashland-ibd-inuse.webp", // TODO: replace with a site photo
    alt: "Ashland Inverted Block Drain (IBD), a precast concrete channel unit with a half-round trough, stepped top edges and a rectangular opening in the end face",
    inUseAlt: "Ashland Inverted Block Drain (IBD) product photo",
    description: "Precast concrete channel unit with a half-round trough, stepped top edges and a rectangular opening in the end face.",
    shownIn: "Product photo only for now. Please confirm your site and drainage requirements with us.",
  },
];

window.ASHLAND_CATEGORIES = [
  { id: "all", label: "All products" },
  { id: "paving", label: "Cabro & paving" },
  { id: "blocks", label: "Hollow blocks" },
  { id: "kerbs", label: "Kerbs" },
  { id: "culverts", label: "Culverts", dimKeys: ["w", "l"], dimLabels: ["Internal diameter", "Length"] },
  { id: "drainage", label: "Drainage" }
];

window.cm_PRODUCTS = window.ASHLAND_PRODUCTS;