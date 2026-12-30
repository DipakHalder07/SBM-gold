export type ProductCategory = "Doors & Windows" | "Pipes" | "Tanks & Finishes";

export const productCategories: ProductCategory[] = ["Doors & Windows", "Pipes", "Tanks & Finishes"];

export type ApprovalItem = {
  code: "ISI" | "BIS" | "PHED" | "PWD" | "WBSEDCL" | "AMRUT" | "MES";
  label: string;
  detail: string;
  highlight?: boolean;
};

export type ProductVisualType = {
  title: string;
  detail: string;
  image: string;
  alt: string;
};

export type ProductTable = {
  title: string;
  lead?: string;
  columns: [string, string];
  rows: { col1: string; col2: string }[];
};

export type Product = {
  slug: string;
  name: string;
  /** Exact SEO <title> string */
  seoTitle: string;
  /** Exact SEO <meta name="description"> string */
  seoDescription: string;
  /** Exact on-page <h1> heading */
  h1: string;
  category: ProductCategory;
  /** Photo on the right of the page title (on top on phones). */
  heroImage: string;
  heroAlt: string;
  /** Up to three headline figures beside the photos. Keep in step with specs and features. */
  stats?: { value: string; label: string }[];
  /** Photo in the key features band. */
  featureImage: string;
  featureAlt: string;
  /** Card text, shown on the home page and the product list. */
  short: string;
  /** Short line under the title on the detail page. */
  tagline: string;
  /** Bold approvals line highlighted prominently on the product page. */
  approvalsLine?: string;
  /** ISI mark callout for products holding an active BIS ISI licence. */
  isiMark?: { standard: string; note: string };
  /** Status note (e.g. BIS certification in progress). */
  statusNote?: string;
  /** Optional B2B enquiry section embedded at the bottom of the product page. */
  b2bEnquiry?: {
    title: string;
    lead: string;
  };
  /** Approval / certification badges displayed in the product approvals strip. */
  approvals: ApprovalItem[];
  overview: string[];
  /** Key points displayed as a scannable bullet list inside Overview. */
  highlights?: string[];
  /** Optional structured data table (e.g. finishes table on uPVC Profiles). */
  extraTable?: ProductTable;
  /** Optional visual showcase grid for product types (e.g. 6 uPVC Window & Door types). */
  visualTypes?: {
    title: string;
    lead?: string;
    items: ProductVisualType[];
  };
  image: string;
  imageAlt: string;
  /** Extra photos for the detail page gallery. */
  gallery?: { src: string; alt: string }[];
  features: { title: string; text: string }[];
  specs: { label: string; value: string }[];
  /** Variants or uses, shown as tags. */
  range: { title: string; items: string[] };
  related: string[];
};

// Shown on products that do not carry the ISI mark themselves, so each line says which
// SBM Gold products the licence or approval belongs to.
export const COMPANY_APPROVALS: ApprovalItem[] = [
  { code: "BIS", label: "BIS Licensed", detail: "For our uPVC pipes (IS 4985)" },
  { code: "ISI", label: "ISI Mark", detail: "On our uPVC pipes and water tanks" },
  { code: "PHED", label: "WB PHED Approved", detail: "For our HDPE and uPVC pipes" },
  { code: "PWD", label: "PWD Approved", detail: "For our HDPE and uPVC pipes" },
];

export const products: Product[] = [
  {
    slug: "upvc-windows-doors",
    name: "uPVC Windows & Doors",
    seoTitle: "uPVC Windows & Doors Manufacturer in Siliguri | SBM Gold",
    seoDescription:
      "German-technology uPVC windows and doors with multi-chamber profiles, up to 40 dB noise reduction and a 20-year warranty. Sliding, casement, tilt & turn and villa styles, made in Siliguri by SBM Gold.",
    h1: "uPVC Windows & Doors Manufacturer in Siliguri, North Bengal",
    category: "Doors & Windows",
    heroImage: "/images/sbm/blog-choosing-windows.jpg",
    heroAlt: "Living room with large white-framed windows and sliding doors opening onto a garden",
    stats: [
      { value: "20 years", label: "Product warranty" },
      { value: "40 dB", label: "Maximum noise cut" },
      { value: "10 years", label: "PEGO hardware warranty" },
    ],
    featureImage: "/images/sbm/window-type-villa.jpg",
    featureAlt: "SBM Gold white uPVC villa window with safety grill in a bright living room",
    short:
      "German-technology multi-chamber uPVC windows and doors made in Siliguri with up to 40 dB noise reduction, PEGO hardware and a 20-year warranty.",
    tagline:
      "German-technology multi-chamber uPVC windows and doors manufactured in Siliguri for homes and projects across North Bengal and West Bengal.",
    approvals: COMPANY_APPROVALS,
    overview: [
      "Manufactured in Siliguri by SBM Gold, our German-technology uPVC windows and doors are engineered for the heat, dust and monsoon rain of North Bengal and West Bengal. Multi-chamber profiles deliver strong heat insulation and cut outside noise by up to 35–40 dB for calmer interiors.",
      "Every window and door system is termite proof and rust proof, and will not warp or rot through changing seasons. Choose from sliding (2 track, 2.5 track and 3 track), openable in-and-out casement, tilt & turn, slide & fold, villa windows and internal doors, with toughened and double glazing options, PEGO hardware (10-year warranty) and a 20-year product warranty.",
    ],
    highlights: [
      "Multi-chamber profile — up to 35–40 dB noise cut and strong heat insulation.",
      "Termite proof, rust proof, does not warp or rot in North Bengal and West Bengal weather.",
      "20-year product warranty; PEGO hardware with a 10-year warranty.",
      "Toughened and double glazing options, made in Siliguri by SBM Gold.",
    ],
    visualTypes: {
      title: "Window & Door Types",
      lead: "Custom-fabricated in Siliguri across sliding, casement, tilt & turn, slide & fold, villa window and internal door configurations.",
      items: [
        {
          title: "Sliding (2 track, 2.5 track, 3 track)",
          detail: "Smooth multi-track sliding windows and balcony doors with optional mosquito mesh track for wide, unobstructed openings.",
          image: "/images/sbm/window-type-sliding.jpg",
          alt: "SBM Gold sliding uPVC window and balcony door with 3-track and mosquito mesh panel",
        },
        {
          title: "Casement — openable in and out",
          detail: "Side-hung openable sashes with multi-point PEGO locking and EPDM gaskets for tight rain, dust and noise sealing.",
          image: "/images/sbm/window-type-casement.jpg",
          alt: "SBM Gold openable white uPVC casement window with multi-point locking handle",
        },
        {
          title: "Tilt & turn",
          detail: "Dual-action sash that tilts inward at the top for safe monsoon ventilation or swings fully open for effortless cleaning.",
          image: "/images/sbm/window-type-tilt-turn.jpg",
          alt: "SBM Gold multi-chamber uPVC tilt and turn window tilted inward for ventilation",
        },
        {
          title: "Slide & fold",
          detail: "Multi-panel accordion bi-fold doors that stack neatly aside to open living rooms onto patios, terraces and gardens.",
          image: "/images/sbm/window-type-slide-fold.jpg",
          alt: "SBM Gold 4-panel white uPVC slide and fold bi-fold doors opening onto a garden patio",
        },
        {
          title: "Villa windows",
          detail: "Engineered for independent homes with integrated safety grill bars, double-glazed casement sash and hinged bug mesh.",
          image: "/images/sbm/window-type-villa.jpg",
          alt: "SBM Gold white uPVC villa window with integrated safety grill and mesh sash",
        },
        {
          title: "Internal doors",
          detail: "Termite-proof, moisture-resistant uPVC internal doors with clean panelled styling, matching frame and smooth lever hardware.",
          image: "/images/sbm/window-type-internal-door.jpg",
          alt: "SBM Gold white panelled uPVC internal door with matching frame and lever handle",
        },
      ],
    },
    image: "/images/sbm/product-01.jpg",
    imageAlt: "SBM Gold sliding uPVC window and door system manufactured in Siliguri",
    gallery: [
      { src: "/images/sbm/feature-01.jpg?v=2", alt: "SBM Gold sliding uPVC window with multi-chamber profile cross-sections" },
      { src: "/images/sbm/feature-03.jpg", alt: "SBM Gold wood-finish casement uPVC window overlooking hills in North Bengal" },
      { src: "/images/sbm/feature-04.jpg", alt: "SBM Gold multi-track sliding uPVC doors opening onto a modern dining room" },
      { src: "/images/sbm/recruit-slide-01.jpg", alt: "SBM Gold German-technology uPVC windows made in Siliguri" },
    ],
    features: [
      {
        title: "Multi-Chamber Profile",
        text: "Up to 35–40 dB noise cut and strong heat insulation to keep interiors quiet and cool across Siliguri and North Bengal.",
      },
      {
        title: "Termite & Rust Proof",
        text: "Weather-sealed uPVC construction that is termite proof, rust proof, and does not warp or rot in monsoon humidity.",
      },
      {
        title: "20-Year Warranty + PEGO Hardware",
        text: "Backed by a 20-year product warranty, paired with genuine PEGO hardware carrying a 10-year warranty.",
      },
      {
        title: "Toughened & Double Glazing",
        text: "Compatible with toughened safety glass and double glazing options for extra sound and thermal performance.",
      },
      {
        title: "Sliding, Casement & Villa Styles",
        text: "Available in 2-track, 2.5-track and 3-track sliding, openable in-and-out casement, tilt & turn, slide & fold, villa windows and internal doors.",
      },
      {
        title: "Manufactured in Siliguri",
        text: "Produced locally in Siliguri, West Bengal with reliable installation and after-sales support across North Bengal and North East India.",
      },
    ],
    specs: [
      { label: "Window & door types", value: "Sliding (2, 2.5, 3 track), casement, tilt & turn, slide & fold, villa, internal doors" },
      { label: "Noise reduction", value: "Up to 35–40 dB (multi-chamber profile)" },
      { label: "Glazing options", value: "Toughened and double glazing" },
      { label: "Product warranty", value: "20 years" },
      { label: "Hardware", value: "PEGO hardware (10-year warranty)" },
      { label: "Manufactured in", value: "Siliguri, West Bengal (North Bengal)" },
    ],
    range: {
      title: "Window & door types",
      items: [
        "Sliding (2 track, 2.5 track, 3 track)",
        "Casement — openable in and out",
        "Tilt & turn",
        "Slide & fold",
        "Villa windows",
        "Internal doors",
      ],
    },
    related: ["upvc-profiles", "wpc-door-frames", "wall-putty"],
  },
  {
    slug: "upvc-profiles",
    name: "uPVC Profiles",
    seoTitle: "uPVC Profile Manufacturer — SBM Gold & Auresta | For Fabricators & Dealers",
    seoDescription:
      "SBM Gold — the first uPVC window and door profile manufacturer in North East India. 32 profiles across 2-track, 2.5-track, 3-track sliding and casement systems, in white, full body and laminated finishes. Dealer and fabricator enquiries welcome.",
    h1: "uPVC Window & Door Profile Manufacturer — For Fabricators & Dealers",
    category: "Doors & Windows",
    heroImage: "/images/sbm/gallery-04.jpg",
    heroAlt: "uPVC profile extrusion lines running at the SBM Gold plant near Siliguri",
    stats: [
      { value: "32", label: "Profiles in the range" },
      { value: "15 years", label: "Profile warranty" },
      { value: "7", label: "Shades to choose from" },
    ],
    featureImage: "/images/sbm/gallery-05.jpg",
    featureAlt: "SBM Gold team laminating uPVC profiles at the plant near Siliguri",
    short:
      "First uPVC profile manufacturer in North East India — 32 sliding and 60 mm casement profiles under SBM Gold & Auresta, supplied per kg to fabricators and dealers.",
    tagline:
      "North East India's first uPVC profile manufacturer — per-kg supply of 32 sliding and 60 mm casement profiles for fabricators and dealers under SBM Gold and Auresta.",
    statusNote: "BIS certification in progress (IS 17953:2023)",
    b2bEnquiry: {
      title: "Become a Dealer / Fabricator",
      lead: "Source per-kg uPVC profiles directly from our Siliguri plant under SBM Gold or Auresta. Fill out the enquiry form below and our dealer & fabricator desk will respond promptly.",
    },
    approvals: [
      { code: "BIS", label: "BIS in Progress", detail: "IS 17953:2023 licence in process", highlight: true },
      { code: "ISI", label: "ISI Mark", detail: "On our uPVC pipes and water tanks" },
      { code: "PHED", label: "WB PHED Approved", detail: "For our HDPE and uPVC pipes" },
      { code: "PWD", label: "PWD Approved", detail: "For our HDPE and uPVC pipes" },
    ],
    overview: [
      "SBM Gold is the first uPVC profile manufacturer in North East India, supplying precision-extruded uPVC window and door profiles on a per-kg B2B basis directly to fabricators and dealers from our Fulbari plant near Siliguri, West Bengal.",
      "Available under two brands — SBM Gold and Auresta — the portfolio spans a full sliding system (2 track, 2.5 track and 3 track) and a 60 mm casement system, totalling 32 profiles across white, full-body coloured-through and laminated finishes. Every profile is backed by a 15-year warranty, and our BIS (ISI) licence for profiles under IS 17953:2023 is currently in progress.",
    ],
    highlights: [
      "SBM Gold is the FIRST uPVC profile manufacturer in North East India.",
      "Two dedicated brands: SBM Gold and Auresta.",
      "Full sliding system (2 track, 2.5 track, 3 track) and a 60 mm casement system — 32 profiles in all.",
      "15-year warranty on the profile.",
      "BIS (ISI) licence for profiles under IS 17953:2023 is in process — BIS certification in progress.",
    ],
    extraTable: {
      title: "Profile Finishes & Shades",
      lead: "Supplied to fabricators and dealers across standard white, coloured-through full body and laminated wood & colour finishes.",
      columns: ["Finish type", "Shades"],
      rows: [
        { col1: "White", col2: "White (standard)" },
        { col1: "Full body (coloured through)", col2: "Brown, Black, Grey" },
        { col1: "Laminated (wood & colour)", col2: "Golden Oak, Dark Walnut, Ultra Black" },
      ],
    },
    image: "/images/sbm/feature-01.jpg?v=2",
    imageAlt: "SBM Gold and Auresta uPVC window and door profiles in white, black and wood finishes",
    gallery: [
      { src: "/images/sbm/quality-03.jpg", alt: "SBM Gold extruded uPVC profile with protective film on the extrusion line" },
      { src: "/images/sbm/quality-01.jpg", alt: "SBM Gold QC inspector checking uPVC profile dimensions with precision caliper" },
      { src: "/images/sbm/gallery-04.jpg", alt: "Theysohn uPVC profile extrusion lines at the SBM Gold plant in Siliguri" },
      { src: "/images/sbm/gallery-05.jpg", alt: "uPVC profile lamination line for wood and colour shades at SBM Gold Siliguri" },
    ],
    features: [
      {
        title: "First in North East India",
        text: "Direct regional extrusion near Siliguri means faster turnaround, dependable per-kg supply and responsive technical support for fabricators and dealers.",
      },
      {
        title: "SBM Gold & Auresta Brands",
        text: "Two distinct brands allowing dealers and fabricators to cater seamlessly to residential, commercial and architectural projects.",
      },
      {
        title: "32 Complete Profiles",
        text: "Full 2-track, 2.5-track and 3-track sliding system plus a 60 mm casement system — 32 precision profiles covering every fabrication requirement.",
      },
      {
        title: "15-Year Profile Warranty",
        text: "Weather-stabilised formulations engineered to resist UV yellowing and distortion in Indian heat and monsoon conditions.",
      },
      {
        title: "White, Full Body & Laminated",
        text: "Choose standard White, coloured-through Full Body (Brown, Black, Grey) or Laminated (Golden Oak, Dark Walnut, Ultra Black).",
      },
      {
        title: "BIS Certification in Progress",
        text: "Every batch is checked in our in-house QC lab; BIS (ISI) licence for uPVC profiles under IS 17953:2023 is currently in progress.",
      },
    ],
    specs: [
      { label: "Brands", value: "SBM Gold and Auresta" },
      { label: "Total profiles", value: "32 profiles" },
      { label: "Sliding system", value: "2 track, 2.5 track, 3 track" },
      { label: "Casement system", value: "60 mm casement system" },
      { label: "Profile warranty", value: "15 years" },
      { label: "BIS status", value: "BIS certification in progress (IS 17953:2023)" },
      { label: "Supply model", value: "Per-kg B2B supply for fabricators & dealers" },
    ],
    range: {
      title: "Systems & finishes",
      items: [
        "SBM Gold",
        "Auresta",
        "2-track sliding",
        "2.5-track sliding",
        "3-track sliding",
        "60 mm casement",
        "White (standard)",
        "Full body: Brown, Black, Grey",
        "Laminated: Golden Oak, Dark Walnut, Ultra Black",
      ],
    },
    related: ["upvc-windows-doors", "wpc-door-frames", "hdpe-pipes"],
  },
  {
    slug: "wpc-door-frames",
    name: "WPC Door Frames",
    seoTitle: "WPC Door Frames Manufacturer in Siliguri | SBM Gold",
    seoDescription:
      "100% waterproof and termite-proof WPC door frames manufactured in Siliguri by SBM Gold. Ready to install and paint in 5×2.5, 4×2.5 and 3×2 inch sizes.",
    h1: "WPC Door Frames Manufacturer in Siliguri",
    category: "Doors & Windows",
    heroImage: "/images/sbm/wpc-door-frame-installed.jpg",
    heroAlt: "Off-white SBM Gold WPC door frame installed in a modern Indian home doorway with the door open",
    stats: [
      { value: "100%", label: "Waterproof" },
      { value: "3", label: "Standard sizes" },
      { value: "5×2.5 in", label: "Largest section" },
    ],
    featureImage: "/images/sbm/wpc-door-frame-closeup.jpg",
    featureAlt: "Close-up cross-section of a cut WPC door frame corner showing its solid, dense composite texture",
    short:
      "Wood-like WPC door frames that are 100% waterproof, termite-proof and stronger than timber. Ready to install and paint in 5×2.5, 4×2.5 and 3×2 inches.",
    tagline:
      "100% waterproof and termite-proof Wood Plastic Composite door frames manufactured in Siliguri, ready to install and paint.",
    approvals: COMPANY_APPROVALS,
    overview: [
      "SBM Gold WPC door frames are manufactured from high-density Wood Plastic Composite in Siliguri, giving homes and projects across North Bengal a frame that is 100% waterproof and termite-proof.",
      "Unlike conventional timber chaukhats that swell during monsoons or suffer termite attack, SBM Gold WPC frames stay dimensionally stable, arrive ready to install and paint, and are available in three standard section sizes.",
    ],
    image: "/images/sbm/product-02.jpg",
    imageAlt: "SBM Gold waterproof and termite-proof WPC door frame manufactured in Siliguri",
    gallery: [
      {
        src: "/images/sbm/wpc-door-frame-installed.jpg",
        alt: "Off-white SBM Gold WPC door frame installed in a modern Indian home doorway with the door open",
      },
      {
        src: "/images/sbm/wpc-door-frame-closeup.jpg",
        alt: "Close-up cross-section of a cut WPC door frame corner showing its solid, dense composite texture",
      },
    ],
    features: [
      {
        title: "100% Waterproof",
        text: "Wood Plastic Composite resists moisture and monsoon humidity without swelling or rotting.",
      },
      {
        title: "Termite-Proof",
        text: "Built to stay completely free from termite and borer damage over the life of the building.",
      },
      {
        title: "Ready to Install & Paint",
        text: "Uniform finish arrives ready to install and paint in any interior or exterior shade.",
      },
    ],
    specs: [
      { label: "Material", value: "Wood Plastic Composite (WPC)" },
      { label: "Sizes", value: "5×2.5, 4×2.5 and 3×2 inches" },
      { label: "Water resistance", value: "100% waterproof" },
      { label: "Termite resistance", value: "Termite-proof" },
      { label: "Finish", value: "Ready to install and paint" },
    ],
    range: {
      title: "Available sizes",
      items: ["5×2.5 inches", "4×2.5 inches", "3×2 inches"],
    },
    related: ["upvc-windows-doors", "upvc-profiles", "wall-putty"],
  },
  {
    slug: "hdpe-pipes",
    name: "HDPE Pipes",
    seoTitle: "HDPE Pipe Manufacturer in Siliguri, West Bengal | IS 4984 | SBM Gold",
    seoDescription:
      "SBM Gold manufactures IS 4984 HDPE pipes from 20 mm to 630 mm in PE63, PE80 and PE100, pressure classes PN 2.5 to PN 16, at its Fulbari plant near Siliguri. PHED and PWD approved. Get a quote today.",
    h1: "HDPE Pipe Manufacturer in Siliguri, West Bengal",
    category: "Pipes",
    heroImage: "/images/sbm/emblem-01.jpg",
    heroAlt: "SBM Gold operator guiding a blue-striped HDPE pipe out of the cooling tank",
    stats: [
      { value: "630 mm", label: "Largest diameter" },
      { value: "PN 16", label: "Highest pressure class" },
      { value: "9", label: "Extrusion lines" },
    ],
    featureImage: "/images/sbm/blog-hdpe-pipes.jpg",
    featureAlt: "Stack of SBM Gold black HDPE pipes with blue stripes",
    short:
      "IS 4984 : 2016 HDPE pipes from 20 mm to 630 mm in PE63, PE80 and PE100 (PN 2.5 to PN 16), made at our Fulbari plant near Siliguri. WB PHED and PWD approved.",
    tagline:
      "IS 4984 : 2016 HDPE pipes from 20 mm to 630 mm in PE63, PE80 and PE100, pressure classes PN 2.5 to PN 16, manufactured at our Fulbari plant near Siliguri.",
    approvalsLine:
      "Approved by WB PHED, PWD (West Bengal), WBSEDCL, Municipal Engineering Directorate (AMRUT) and MES.",
    approvals: [
      { code: "PHED", label: "WB PHED", detail: "Public Health Engineering Dept., WB", highlight: true },
      { code: "PWD", label: "PWD (West Bengal)", detail: "Public Works Dept., Govt. of WB", highlight: true },
      { code: "WBSEDCL", label: "WBSEDCL", detail: "WB State Electricity Distribution Co.", highlight: true },
      { code: "AMRUT", label: "MED (AMRUT)", detail: "Municipal Engineering Directorate", highlight: true },
      { code: "MES", label: "MES", detail: "Military Engineer Services, MoD", highlight: true },
      { code: "BIS", label: "BIS / ISI", detail: "Made to IS 4984; ISI mark on our uPVC pipes" },
    ],
    overview: [
      "SBM Gold manufactures IS 4984 : 2016 HDPE pipes from 20 mm to 630 mm outside diameter across PE63, PE80 and PE100 material grades and pressure classes PN 2.5 to PN 16 (SDR 41 to SDR 6). Supplied in straight 6 m lengths and coils in black with blue stripes, our pipes deliver leak-free, butt-welded performance for water supply, irrigation, industry and cable ducting.",
      "Produced on 9 extrusion lines at our Fulbari plant near Siliguri — one of Eastern India's largest plastic processing units — our pipes are made with IOCL PE100 raw material tested in our in-house QC lab, and are suitable for Jal Jeevan Mission and PHED water supply schemes.",
    ],
    highlights: [
      "SBM Gold was the first in North East India to make 450 mm HDPE pipe (2023).",
      "Made on 9 extrusion lines at the Fulbari plant, one of Eastern India's largest plastic processing units.",
      "Raw material is IOCL PE100, tested in our in-house QC lab.",
      "Suitable for Jal Jeevan Mission and PHED water supply schemes.",
    ],
    image: "/images/sbm/product-hdpe-pipes-centered.jpg?v=2",
    imageAlt: "SBM Gold IS 4984 black HDPE pipe with blue stripes stacked at Fulbari plant, Siliguri",
    gallery: [
      { src: "/images/sbm/emblem-03.jpg?v=2", alt: "SBM Gold HDPE pipe tensile strength test in Fulbari in-house QC lab" },
      { src: "/images/sbm/emblem-02.jpg", alt: "SBM Gold engineer inspecting blue-striped HDPE pipes in Siliguri" },
      { src: "/images/sbm/emblem-01.jpg", alt: "HDPE pipe extrusion line at the SBM Gold Fulbari plant near Siliguri" },
    ],
    features: [
      {
        title: "20 mm to 630 mm Full Range",
        text: "Complete outside diameter range in PE63, PE80 and PE100, including the 450 mm HDPE pipe first manufactured in North East India by SBM Gold in 2023.",
      },
      {
        title: "9 Extrusion Lines at Fulbari",
        text: "High-volume capacity from one of Eastern India's largest plastic processing units near Siliguri for timely project delivery.",
      },
      {
        title: "IOCL PE100 & In-House QC",
        text: "Virgin IOCL PE100 raw material tested in our in-house laboratory for hydrostatic pressure, tensile strength and dimensional accuracy.",
      },
      {
        title: "Govt. & Infrastructure Approved",
        text: "Approved by WB PHED, PWD (West Bengal), WBSEDCL, Municipal Engineering Directorate (AMRUT) and MES for Jal Jeevan Mission and municipal lines.",
      },
      {
        title: "PN 2.5 to PN 16 Classes",
        text: "Available across SDR 41 to SDR 6 pressure classes in straight 6 m lengths and coils to suit every site requirement.",
      },
      {
        title: "Leak-Free Welded Joints",
        text: "Butt-fusion jointing delivers a seamless, corrosion-free pipeline for water supply, irrigation, industry and cable ducting.",
      },
    ],
    specs: [
      { label: "Standard", value: "IS 4984 : 2016" },
      { label: "Size range", value: "20 mm to 630 mm (outside diameter)" },
      { label: "Material grades", value: "PE63, PE80, PE100" },
      { label: "Pressure classes", value: "PN 2.5 to PN 16 (SDR 41 to SDR 6)" },
      { label: "Supply form", value: "Straight 6 m lengths and coils" },
      { label: "Colour", value: "Black with blue stripes" },
      { label: "Application", value: "Water supply, irrigation, industry, cable ducting" },
    ],
    range: {
      title: "Applications",
      items: ["Water supply", "Jal Jeevan Mission & PHED schemes", "Irrigation", "Industry", "Cable ducting"],
    },
    related: ["upvc-agri-pipes", "water-tanks", "upvc-windows-doors"],
  },
  {
    slug: "upvc-agri-pipes",
    name: "uPVC & Agri Pipes",
    seoTitle: "uPVC Pipe Manufacturer | IS 4985 | PHED Approved | SBM Gold Siliguri",
    seoDescription:
      "BIS-licensed IS 4985 uPVC pipes for water supply and agriculture, 20 mm to 315 mm, plus IS 12818 casing pipe, made at SBM Gold's Fulbari plant, Siliguri. PHED approved.",
    h1: "uPVC Pipe Manufacturer — IS 4985, PHED Approved",
    category: "Pipes",
    heroImage: "/images/sbm/gallery-02.jpg",
    heroAlt: "uPVC pipe extrusion machinery at the SBM Gold Fulbari plant, Siliguri",
    stats: [
      { value: "315 mm", label: "Largest diameter" },
      { value: "PN 10", label: "Highest pressure class" },
      { value: "6 m", label: "Straight lengths" },
    ],
    featureImage: "/images/sbm/recruit-slide-05.jpg",
    featureAlt: "Blue SBM Gold uPVC pipes standing in a group",
    short:
      "BIS-licensed IS 4985 uPVC pipes (20 mm to 315 mm) and IS 12818 borewell casing pipes made at our Fulbari plant, Siliguri. ISI marked and WB PHED & PWD approved.",
    tagline:
      "BIS-licensed IS 4985 uPVC pipes for drinking water and agriculture (20 mm to 315 mm), plus IS 12818 borewell casing pipes, made at our Fulbari plant in Siliguri.",
    isiMark: { standard: "IS 4985", note: "BIS-licensed ISI marked uPVC pipe" },
    approvalsLine:
      "BIS-licensed for uPVC pipe (IS 4985 — ISI marked). Approved by WB PHED and PWD (West Bengal).",
    approvals: [
      { code: "ISI", label: "ISI Marked (IS 4985)", detail: "Active BIS licence for uPVC pipe", highlight: true },
      { code: "BIS", label: "BIS Licensed", detail: "Licence held for IS 4985", highlight: true },
      { code: "PHED", label: "WB PHED Approved", detail: "Approved for water supply works", highlight: true },
      { code: "PWD", label: "PWD Approved", detail: "Public Works Dept., West Bengal", highlight: true },
    ],
    overview: [
      "SBM Gold holds the BIS licence for IS 4985 uPVC pipes and carries the ISI mark on our water supply and agricultural pipe range. Manufactured at our Fulbari plant near Siliguri from 20 mm to 315 mm across Class 1 to Class 5 (PN 2.5 to PN 10), these 6 m straight-length pipes are approved by WB PHED and PWD (West Bengal).",
      "Alongside potable drinking water and irrigation pipelines, we manufacture IS 12818 casing pipes for borewells — offering a rust-free, smooth-bore, long-service alternative to galvanised iron pipes.",
    ],
    highlights: [
      "Active BIS licence for IS 4985 uPVC pipes carrying the ISI mark.",
      "Approved by WB PHED and PWD (West Bengal).",
      "20 mm to 315 mm across Class 1 to Class 5 (PN 2.5 to PN 10), supplied in 6 m straight lengths.",
      "Also available in IS 12818 borewell casing pipes for groundwater and agricultural applications.",
    ],
    image: "/images/sbm/product-upvc-pipes.jpg?v=2",
    imageAlt: "SBM Gold ISI-marked IS 4985 uPVC pipe manufactured at Fulbari plant, Siliguri",
    gallery: [
      { src: "/images/sbm/recruit-slide-06.jpg", alt: "SBM Gold drip irrigation line watering seedlings" },
      { src: "/images/sbm/recruit-slide-05.jpg", alt: "Bundles of SBM Gold IS 4985 uPVC pipes packed in Siliguri" },
      {
        src: "/images/sbm/borewell-casing-pipe.jpg",
        alt: "Blue rigid uPVC borewell casing pipes stacked beside a drilling rig in a green Indian field",
      },
    ],
    features: [
      {
        title: "BIS-Licensed ISI Marked (IS 4985)",
        text: "We hold the active BIS licence for IS 4985 uPVC pipes, tested in our in-house QC lab for pressure and dimensional consistency.",
      },
      {
        title: "WB PHED & PWD Approved",
        text: "Trusted across West Bengal public water supply, municipal and rural drinking water projects.",
      },
      {
        title: "IS 12818 Borewell Casing",
        text: "Dedicated borewell casing pipes engineered to protect tube wells from soil collapse and groundwater corrosion.",
      },
    ],
    specs: [
      { label: "Standards", value: "IS 4985 (water & agri) · IS 12818 (casing / borewell)" },
      { label: "Size range", value: "20 mm to 315 mm" },
      { label: "Classes", value: "Class 1 to Class 5 (PN 2.5 to PN 10)" },
      { label: "Supply form", value: "Straight lengths, 6 m" },
      { label: "Application", value: "Drinking water, agriculture, borewell casing" },
    ],
    range: {
      title: "Applications",
      items: ["Drinking water", "Agriculture & irrigation", "Borewell casing (IS 12818)", "Plumbing lines"],
    },
    related: ["hdpe-pipes", "water-tanks", "wall-putty"],
  },
  {
    slug: "water-tanks",
    name: "Water Tanks",
    seoTitle: "Water Tank Manufacturer in Siliguri — ISI, IS 12701 | SBM Gold",
    seoDescription:
      "ISI-marked IS 12701 water tanks from 100 to 10,000 litres, in 2 to 4 layers, food-grade and UV-protected. Manufactured by SBM Gold, Siliguri.",
    h1: "Water Tank Manufacturer — ISI Marked, IS 12701",
    category: "Tanks & Finishes",
    heroImage: "/images/sbm/emblem-04.jpg",
    heroAlt: "Water tank moulding machine at the SBM Gold factory in Siliguri",
    stats: [
      { value: "10,000 L", label: "Largest capacity" },
      { value: "4 layers", label: "Maximum, from 2" },
      { value: "IS 12701", label: "ISI marked" },
    ],
    featureImage: "/images/sbm/blog-water-tanks.jpg",
    featureAlt: "Green and blue SBM Gold water tanks side by side",
    short:
      "ISI-marked IS 12701 food-grade, UV-protected water tanks from 100 to 10,000 litres in 2, 3 and 4 layers. Manufactured by SBM Gold in Siliguri.",
    tagline:
      "ISI-marked IS 12701 roto-moulded water tanks from 100 to 10,000 litres in 2, 3 and 4 layers — food-grade, UV-protected and built for long life.",
    isiMark: { standard: "IS 12701", note: "ISI marked water storage tank" },
    approvalsLine:
      "ISI marked to IS 12701 — food-grade, UV-protected multi-layer water tanks manufactured in Siliguri by SBM Gold.",
    approvals: [
      { code: "ISI", label: "ISI Marked (IS 12701)", detail: "Rotational moulded water tanks", highlight: true },
      { code: "BIS", label: "BIS Standard IS 12701", detail: "Food-grade & UV-protected", highlight: true },
      { code: "PHED", label: "WB PHED Approved", detail: "For our HDPE and uPVC pipes" },
      { code: "PWD", label: "PWD Approved", detail: "For our HDPE and uPVC pipes" },
    ],
    overview: [
      "SBM Gold manufactures ISI-marked IS 12701 water storage tanks in Siliguri, West Bengal, covering capacities from 100 to 10,000 litres in 2-layer, 3-layer and 4-layer constructions.",
      "Roto-moulded from food-grade material with UV protection for rooftop exposure and long service life, our tanks keep stored water clean, safe and cooler through harsh summers in green, blue, black and white finishes.",
    ],
    image: "/images/sbm/product-water-tank-centered.jpg",
    imageAlt: "SBM Gold ISI-marked IS 12701 water tanks in green, blue, black and white",
    gallery: [
      { src: "/images/sbm/feature-02.jpg?v=3", alt: "SBM Gold IS 12701 multi-layer water tanks in Siliguri" },
      { src: "/images/sbm/emblem-04.jpg?v=2", alt: "Roto-moulding machine manufacturing SBM Gold water tanks at the Siliguri factory" },
      {
        src: "/images/sbm/water-tank-rooftop.jpg",
        alt: "Blue and green SBM Gold ribbed overhead water storage tanks installed on an Indian concrete rooftop with green hills behind",
      },
    ],
    features: [
      {
        title: "ISI Marked (IS 12701)",
        text: "Manufactured to IS 12701 standards for structural strength, hygiene and consistent wall thickness.",
      },
      {
        title: "Food-Grade & UV-Protected",
        text: "Food-grade virgin inner layer and UV-stabilised outer shield built for harsh rooftop sun and long life.",
      },
      {
        title: "100 to 10,000 Litres (2–4 Layers)",
        text: "Roto-moulded tanks in 2, 3 and 4 layers for homes, apartments, farms and commercial buildings.",
      },
    ],
    specs: [
      { label: "Standard", value: "IS 12701 (ISI marked)" },
      { label: "Capacity", value: "100 to 10,000 litres" },
      { label: "Layers", value: "2, 3 and 4 layer" },
      { label: "Features", value: "Food grade, UV protected, long life" },
    ],
    range: {
      title: "Available colours",
      items: ["Green", "Blue", "Black", "White"],
    },
    related: ["upvc-agri-pipes", "hdpe-pipes", "wall-putty"],
  },
  {
    slug: "wall-putty",
    name: "Wall Putty",
    seoTitle: "Wall Putty Manufacturer in Siliguri | SBM Gold",
    seoDescription:
      "SBM Gold wall putty, manufactured in Siliguri — a smooth, strong base for paint on interior and exterior walls.",
    h1: "Wall Putty Manufacturer in Siliguri",
    category: "Tanks & Finishes",
    heroImage: "/images/sbm/gallery-01.jpg",
    heroAlt: "Modern home with smooth painted exterior walls beside a pool",
    featureImage: "/images/sbm/recruit-slide-03.jpg",
    featureAlt: "Two bags of SBM Gold white cement wall putty",
    short:
      "White cement-based wall putty manufactured in Siliguri — a smooth, strong base for paint on interior and exterior walls with excellent adhesion.",
    tagline:
      "White cement-based wall putty manufactured in Siliguri — a smooth, strong base for paint on interior and exterior walls.",
    approvals: COMPANY_APPROVALS,
    overview: [
      "SBM Gold Wall Putty is a white cement-based putty manufactured in Siliguri to give interior and exterior walls a smooth, strong base before painting.",
      "Formulated for easy spreadability and strong adhesion to plastered masonry, it resists moisture, UV rays and flaking so paint finishes look sharper and stay intact for longer.",
    ],
    image: "/images/sbm/product-wall-putty-centered.jpg",
    imageAlt: "SBM Gold white cement wall putty bags manufactured in Siliguri",
    gallery: [
      { src: "/images/sbm/recruit-slide-03.jpg", alt: "SBM Gold interior and exterior wall putty bags ready for dispatch" },
      {
        src: "/images/sbm/wall-putty-application.jpg",
        alt: "Painter spreading white wall putty on an interior plastered wall with a steel putty blade",
      },
    ],
    features: [
      {
        title: "Smooth Base for Paint",
        text: "Fills fine pores and unevenness to create a refined, bright white surface that enhances paint finish.",
      },
      {
        title: "Strong Adhesion & Spread",
        text: "Easy to apply with high bond strength on both interior and exterior plastered walls.",
      },
      {
        title: "Weather & Crack Resistant",
        text: "Water, scratch and UV resistant formulation that helps reduce hairline cracking.",
      },
    ],
    specs: [
      { label: "Base", value: "White cement" },
      { label: "Use", value: "Interior and exterior walls" },
      { label: "Finish", value: "Smooth, strong base for paint" },
      { label: "Resistance", value: "Scratch, UV and water resistant" },
      { label: "Manufactured in", value: "Siliguri, West Bengal" },
    ],
    range: {
      title: "Used on",
      items: ["Interior walls", "Exterior walls"],
    },
    related: ["upvc-windows-doors", "wpc-door-frames", "water-tanks"],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const getRelated = (product: Product) =>
  product.related.map(getProduct).filter((p): p is Product => Boolean(p));
