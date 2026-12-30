export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  imageAlt: string;
  /** Slug of the product this article leads to. */
  product: string;
  date: string;
  body: BlogBlock[];
};

export const posts: BlogPost[] = [
  {
    slug: "hdpe-pipe-pressure-classes-pn6-vs-pn10",
    title: "HDPE Pipe Pressure Classes Explained — PN 6 vs PN 10, and Which to Use",
    excerpt:
      "What PN and SDR ratings mean under IS 4984 : 2016, how PN 6 compares with PN 10, and how to specify the right HDPE pipe class for water supply and irrigation.",
    category: "Pipes",
    image: "/images/sbm/product-hdpe-pipes-centered.jpg?v=2",
    imageAlt: "SBM Gold IS 4984 black HDPE pipes with blue stripes stacked at Fulbari plant, Siliguri",
    product: "hdpe-pipes",
    date: "2026.12.28",
    body: [
      {
        type: "p",
        text: "When ordering HDPE pipes for a water supply scheme, farm line or industrial site, outside diameter is only half the specification. The pressure class — marked as PN (Nominal Pressure) under IS 4984 : 2016 — determines wall thickness, safe operating pressure and how well the pipeline handles pumping surges over decades of service.",
      },
      { type: "h2", text: "What PN and SDR mean on an IS 4984 HDPE pipe" },
      {
        type: "p",
        text: "PN indicates the maximum continuous working pressure in bar (roughly kg/cm²) that the pipe can safely handle at the reference water temperature in the standard; warmer water lowers the limit. SDR (Standard Dimension Ratio) is the ratio of outside diameter to minimum wall thickness: a lower SDR number means a thicker wall and a higher pressure class. Across PE63, PE80 and PE100 grades, IS 4984 covers classes from PN 2.5 (SDR 41) up to PN 16 (SDR 6).",
      },
      { type: "h2", text: "PN 6 vs PN 10: where each class fits" },
      {
        type: "ul",
        items: [
          "PN 6 (6 bar / ~6 kg/cm²): Well suited to gravity-fed water distribution, low-to-medium head agricultural irrigation, drainage transfer and branch lines where pump pressure stays moderate.",
          "PN 10 (10 bar / ~10 kg/cm²): Preferred for pumped municipal water mains, Jal Jeevan Mission and PHED rural or urban supply networks, undulating terrain with elevation changes, and lines subject to frequent valve operation or pressure surges.",
          "Higher classes (PN 12.5 and PN 16): Specified for high-head pumping mains, steep gradients and heavy industrial process water lines.",
        ],
      },
      { type: "h2", text: "Why material grade (PE100 vs PE80 & PE63) matters" },
      {
        type: "p",
        text: "Higher-strength resin lets a pipe carry the same PN pressure rating with a lighter, more efficient wall and wider internal bore for better flow. Using virgin IOCL PE100 raw material — tested in an in-house QC lab for hydrostatic strength and melt flow — ensures consistent butt-fusion joints and long-term crack resistance.",
      },
      { type: "h2", text: "HDPE pipes manufactured at Fulbari, near Siliguri" },
      {
        type: "p",
        text: "SBM Gold manufactures IS 4984 : 2016 HDPE pipes from 20 mm to 630 mm across PE63, PE80 and PE100 grades in pressure classes PN 2.5 to PN 16 (SDR 41 to SDR 6) on 9 extrusion lines at our Fulbari plant near Siliguri. Approved by WB PHED, PWD (West Bengal), WBSEDCL, Municipal Engineering Directorate (AMRUT) and MES, our pipes are supplied in 6 m straight lengths and coils.",
      },
    ],
  },
  {
    slug: "upvc-vs-aluminium-windows-north-bengal",
    title: "uPVC vs Aluminium Windows for North Bengal's Heat, Dust and Monsoon",
    excerpt:
      "Comparing multi-chamber uPVC and aluminium frames across summer heat, monsoon driving rain, highway dust and long-term maintenance in Siliguri and North Bengal.",
    category: "Doors & Windows",
    image: "/images/sbm/feature-03.jpg",
    imageAlt: "SBM Gold multi-chamber uPVC window overlooking hills in North Bengal",
    product: "upvc-windows-doors",
    date: "2026.12.24",
    body: [
      {
        type: "p",
        text: "Homes in Siliguri, Jalpaiguri and across North Bengal deal with three tough climate realities every year: humid summer heat, fine road dust during dry months, and months of heavy monsoon rain. The window frame you choose directly affects indoor temperature, street noise and how tightly rooms stay sealed during storms.",
      },
      { type: "h2", text: "Heat insulation in summer" },
      {
        type: "p",
        text: "Standard aluminium is a natural heat conductor, transferring outdoor warmth straight into air-conditioned rooms. Multi-chamber uPVC profiles trap insulating air pockets inside the frame, significantly reducing heat transfer and helping rooms stay cooler — especially when paired with double glazing.",
      },
      { type: "h2", text: "Dust, monsoon sealing and noise reduction" },
      {
        type: "ul",
        items: [
          "Fusion-welded corners and EPDM compression gaskets seal tightly against driving monsoon rain and fine dust.",
          "Multi-chamber uPVC profiles deliver up to 35–40 dB noise cut, making busy Siliguri roads noticeably quieter indoors.",
          "Unlike metal frames that can corrode in damp air or timber that swells and attracts termites, uPVC is rust proof, termite proof and does not warp or rot.",
        ],
      },
      { type: "h2", text: "Styles, glazing and long-term warranty" },
      {
        type: "p",
        text: "SBM Gold manufactures German-technology uPVC windows and doors in Siliguri across 2-track, 2.5-track and 3-track sliding, openable in-and-out casement, tilt & turn, slide & fold, villa windows and internal doors. Available with toughened and double glazing options, they come with PEGO hardware carrying a 10-year warranty and a 20-year product warranty.",
      },
    ],
  },
  {
    slug: "how-to-read-isi-marking-is-4985-upvc-pipe",
    title: "How to Read the ISI Marking on an IS 4985 uPVC Pipe",
    excerpt:
      "A quick on-site checklist for plumbers, contractors and engineers to decode the ISI mark, pressure class and standard print line on uPVC pipes.",
    category: "Pipes",
    image: "/images/sbm/product-upvc-pipes.jpg?v=2",
    imageAlt: "SBM Gold BIS-licensed ISI marked IS 4985 uPVC pipe manufactured in Siliguri",
    product: "upvc-agri-pipes",
    date: "2026.12.20",
    body: [
      {
        type: "p",
        text: "Two grey uPVC pipes can look almost identical on a truck, yet perform very differently once buried underground or put under pump pressure. Reading the print line along the pipe — and checking for a genuine BIS ISI mark — is the fastest way to verify quality before installation.",
      },
      { type: "h2", text: "What to check on the pipe print line" },
      {
        type: "ul",
        items: [
          "The ISI mark and CM/L licence number: Confirms the manufacturer holds an active Bureau of Indian Standards (BIS) licence for that standard, which can be cross-checked on the BIS Care portal.",
          "Standard code (IS 4985 or IS 12818): IS 4985 covers unplasticised PVC pipes for potable water supply and agriculture; IS 12818 covers uPVC casing pipes for borewells.",
          "Nominal outside diameter: Standard sizes from 20 mm to 315 mm must match the fittings and flow design.",
          "Pressure class: Marked as Class 1 to Class 5 (covering PN 2.5 to PN 10), indicating safe operating pressure and wall thickness.",
          "Manufacturer name and batch code: Enables traceability back to the production shift and QC lab test records.",
        ],
      },
      { type: "h2", text: "BIS-licensed uPVC pipes from Siliguri" },
      {
        type: "p",
        text: "SBM Gold holds the BIS licence for IS 4985 uPVC pipes and carries the ISI mark across our 20 mm to 315 mm range in Class 1 to Class 5 (PN 2.5 to PN 10), supplied in 6 m straight lengths alongside IS 12818 borewell casing pipes. Made at our Fulbari plant near Siliguri, our uPVC pipes are approved by WB PHED and PWD (West Bengal).",
      },
    ],
  },
  {
    slug: "which-water-tank-size-and-layers-for-home",
    title: "Which Water Tank Size and How Many Layers for a Home",
    excerpt:
      "How to pick the right overhead water tank capacity (100 to 10,000 litres) and decide between 2-layer, 3-layer and 4-layer ISI-marked tanks.",
    category: "Water Tanks",
    image: "/images/sbm/product-water-tank-centered.jpg",
    imageAlt: "SBM Gold ISI-marked IS 12701 water tanks in green, blue, black and white",
    product: "water-tanks",
    date: "2026.12.16",
    body: [
      {
        type: "p",
        text: "Choosing a rooftop water tank that is too small leaves a household running dry between municipal supply timings, while choosing a poorly insulated tank turns overhead water scalding hot in summer. Getting capacity and layer count right saves both hassle and replacement cost.",
      },
      { type: "h2", text: "How to pick the right water tank capacity" },
      {
        type: "ul",
        items: [
          "500 litres: Suits a 2 to 3 person household with regular daily water supply.",
          "1,000 litres: The practical standard for a 4 to 5 person family home, offering a comfortable daily buffer.",
          "1,500 to 2,000 litres: Ideal for larger joint families, independent villas or homes with intermittent supply schedules.",
          "3,000 to 10,000 litres: Built for multi-storey apartments, commercial buildings, schools and agricultural storage.",
        ],
      },
      { type: "h2", text: "2-layer vs 3-layer vs 4-layer water tanks" },
      {
        type: "ul",
        items: [
          "2-layer tanks: Combine a UV-protected outer shell with a hygienic food-grade inner layer for shaded or moderate-sun installations.",
          "3-layer tanks: Add a dark middle barrier layer that blocks sunlight from entering the tank, preventing algae growth and improving impact strength.",
          "4-layer tanks: Include an insulating foam middle layer designed for open rooftops in hot summers so stored water stays noticeably cooler.",
        ],
      },
      { type: "h2", text: "Look for IS 12701 (ISI marked) tanks" },
      {
        type: "p",
        text: "Always check for the IS 12701 ISI mark and food-grade inner material so stored drinking water stays clean and odour-free. SBM Gold manufactures ISI-marked IS 12701 roto-moulded water tanks in Siliguri from 100 to 10,000 litres across 2, 3 and 4 layers.",
      },
    ],
  },
  {
    slug: "upvc-profile-finishes-white-full-body-laminated",
    title: "uPVC Profile Finishes — White, Full Body and Laminated, Explained for Fabricators",
    excerpt:
      "A B2B guide for window fabricators and dealers comparing standard white, coloured-through full body and laminated uPVC profiles across sliding and casement systems.",
    category: "uPVC Profiles",
    image: "/images/sbm/feature-01.jpg?v=2",
    imageAlt: "SBM Gold and Auresta white, full body and wood-laminated uPVC window profiles",
    product: "upvc-profiles",
    date: "2026.12.12",
    body: [
      {
        type: "p",
        text: "Homeowners and architects across North Bengal and North East India increasingly want windows that match dark facades, timber interiors or minimalist concrete elevations. For fabricators and dealers, understanding how white, full body and laminated uPVC profiles behave during welding, cutting and installation helps recommend the right option on every quote.",
      },
      { type: "h2", text: "1. White (standard)" },
      {
        type: "p",
        text: "Standard white remains the highest-volume finish in residential and commercial projects. It reflects solar heat efficiently, pairs with every interior palette and gives fabricators fast stock rotation across 2-track, 2.5-track, 3-track sliding and 60 mm casement systems.",
      },
      { type: "h2", text: "2. Full body (coloured through — Brown, Black, Grey)" },
      {
        type: "p",
        text: "In full-body profiles, the pigment is extruded right through the uPVC substrate rather than applied only on the surface. When fabricators cut, groove or fusion-weld corners, the exposed edges and welded seams stay colour-matched in Brown, Black or Grey without showing a contrasting white line.",
      },
      { type: "h2", text: "3. Laminated (wood & colour — Golden Oak, Dark Walnut, Ultra Black)" },
      {
        type: "p",
        text: "Laminated profiles bond weather-resistant architectural foils onto the extruded profile on dedicated lamination lines. Finishes like Golden Oak, Dark Walnut and Ultra Black give villas and premium apartments the warmth of natural wood or crisp matte black with zero timber maintenance.",
      },
      { type: "h2", text: "Direct per-kg supply from North East India's first profile manufacturer" },
      {
        type: "p",
        text: "SBM Gold is the first uPVC profile manufacturer in North East India, supplying fabricators and dealers from our Siliguri plant under two brands — SBM Gold and Auresta. Our range covers 32 profiles across full sliding (2, 2.5 and 3 track) and 60 mm casement systems with a 15-year profile warranty, and BIS certification under IS 17953:2023 is currently in progress.",
      },
    ],
  },
  // LinkedIn articles 1–11 (newest first)
  {
    "slug": "quality-proven-over-time",
    "title": "A Building Doesn’t Prove Its Quality on Day One. Time Does.",
    "excerpt": "A building can look perfect on inauguration day. Its real quality shows after years of monsoons, heat and everyday use.",
    "category": "Building Insights",
    "image": "/images/sbm/gallery-01.jpg",
    "imageAlt": "Modern home with large windows beside a swimming pool",
    "product": "wall-putty",
    "date": "2026.11.20",
    "body": [
      {
        "type": "p",
        "text": "A building can look perfect on the day of its inauguration. Fresh walls, flawless finishes and an impressive structure. But what happens after five monsoons, changing temperatures and years of everyday use? That's when the real quality of construction begins to show."
      },
      {
        "type": "p",
        "text": "Cracks, seepage, corrosion and structural wear don't always appear overnight. Often, they are the result of choices made much earlier, especially when it comes to construction materials."
      },
      {
        "type": "p",
        "text": "This is why the right materials matter. A building's long-term performance depends on more than its design. It depends on the strength, consistency and reliability of what goes into building it."
      },
      {
        "type": "p",
        "text": "This is where SBM Gold believes the difference begins. Construction materials should never be treated as just another purchase on a project checklist. They are an investment in the structure's future. From selecting dependable materials to prioritising quality over short-term savings, every decision contributes to how a building performs over time."
      },
      {
        "type": "p",
        "text": "At SBM Gold, the focus is on encouraging better construction choices, where quality isn't compromised for immediate convenience. Because a strong structure is not created by one big decision, but by several right decisions made throughout the construction process."
      },
      {
        "type": "p",
        "text": "A building doesn't need to prove its quality on day one. Its real story is told years later."
      },
      {
        "type": "p",
        "text": "SBM Gold — Building with quality today, for structures that stand strong tomorrow."
      }
    ]
  },
  {
    "slug": "last-minute-decisions-construction",
    "title": "A Construction Site Is Only as Strong as Its Last-Minute Decisions",
    "excerpt": "One last-minute decision can undo weeks of careful planning, and the consequences aren't always visible right away.",
    "category": "Building Insights",
    "image": "/images/sbm/company-04.jpg",
    "imageAlt": "SBM GOLD manufacturing plant floor with stock ready for dispatch",
    "product": "wpc-door-frames",
    "date": "2026.11.19",
    "body": [
      {
        "type": "p",
        "text": "One last-minute decision can undo weeks of careful planning. And on a construction site, the consequences aren't always visible right away."
      },
      {
        "type": "p",
        "text": "A material gets substituted because it's readily available. A purchase is rushed to meet a deadline. Specifications take a back seat because the work simply cannot stop."
      },
      {
        "type": "p",
        "text": "These may seem like practical decisions in the moment, but they can affect the project's quality, budget, and timeline long after the work is done."
      },
      {
        "type": "p",
        "text": "That's why choosing building materials should never be just about availability or price. It takes the right specifications, consistent quality, and a supplier who understands that every material has a role to play in the bigger picture."
      },
      {
        "type": "p",
        "text": "This is where SBM Gold makes a difference. By bringing building material solutions closer to the needs of construction projects, SBM Gold aims to make material selection more dependable and the procurement process more straightforward."
      },
      {
        "type": "p",
        "text": "Because the right material, sourced at the right time, can help projects stay on track without compromising on what matters."
      },
      {
        "type": "p",
        "text": "Construction is full of decisions. Some are visible in the final structure; others are made long before anyone sees the result."
      },
      {
        "type": "p",
        "text": "At SBM Gold, we believe building better starts with choosing better — right from the very first order to the final stage of construction."
      }
    ]
  },
  {
    "slug": "materials-behind-the-scenes",
    "title": "The Most Important Part of a Building Is Often the Part You Never See",
    "excerpt": "Behind the paint, flooring and windows are pipes, tanks and fittings quietly working every single day.",
    "category": "Building Insights",
    "image": "/images/sbm/gallery-02.jpg",
    "imageAlt": "Extrusion lines at the SBM GOLD manufacturing plant",
    "product": "water-tanks",
    "date": "2026.11.18",
    "body": [
      {
        "type": "p",
        "text": "We notice the paint, flooring, windows and design. But behind all of it are pipes, tanks, fittings and other materials quietly working every single day."
      },
      {
        "type": "p",
        "text": "Nobody notices a pipe running behind a wall when everything is working perfectly. But the moment there’s a leak, crack or failure, that invisible material becomes the biggest problem."
      },
      {
        "type": "p",
        "text": "That’s why at SBM Gold, we believe building materials should never be chosen only for how they look or what they cost. They should be chosen for the quality, reliability and performance they deliver over time."
      },
      {
        "type": "p",
        "text": "For us, SBM Gold is about more than supplying building materials. It is about building trust into the parts of a project that people may never see, but depend on every single day."
      },
      {
        "type": "p",
        "text": "Because when a material is working well, nobody talks about it. And that’s exactly what dependable building materials are supposed to do."
      },
      {
        "type": "p",
        "text": "At SBM Gold, we build for the visible spaces — by taking care of what works behind the scenes."
      }
    ]
  },
  {
    "slug": "cost-of-cheapest-material",
    "title": "The Cost of Choosing the Cheapest Material",
    "excerpt": "A cheaper material doesn’t always mean a cheaper building. Sometimes, it simply means the bigger bill comes later.",
    "category": "Building Insights",
    "image": "/images/sbm/gallery-06.jpg?v=5",
    "imageAlt": "SBM GOLD warehouse staff carrying packaged profiles and pipes",
    "product": "upvc-agri-pipes",
    "date": "2026.11.17",
    "body": [
      {
        "type": "p",
        "text": "A cheaper material doesn’t always mean a cheaper building. Sometimes, it simply means the bigger bill comes later."
      },
      {
        "type": "p",
        "text": "During construction, every decision gets measured against a budget. And understandably, when two materials look similar, the cheaper one can seem like the obvious choice. But a building isn’t used for a few months. It has to deal with heat, rain, pressure, moisture and everyday wear for years."
      },
      {
        "type": "p",
        "text": "That’s where the real difference between materials starts showing."
      },
      {
        "type": "p",
        "text": "A pipe that needs replacing, a fitting that develops a problem, or a material that doesn’t perform as expected doesn’t just add the cost of a new product. There’s labour, time, disruption and sometimes damage to other parts of the building."
      },
      {
        "type": "p",
        "text": "So the better question isn’t always, “How much will this save me today?” It’s “How much will this cost me over the life of the building?”"
      },
      {
        "type": "p",
        "text": "At SBM Gold, this is why the focus goes beyond simply offering building materials. The idea is to choose products with quality, reliability and long-term performance in mind."
      },
      {
        "type": "p",
        "text": "Because good construction isn’t about spending the most. It’s about making choices you won’t have to pay for twice."
      },
      {
        "type": "p",
        "text": "Choose for the building you want to have years from now, not just the budget you have today."
      }
    ]
  },
  {
    "slug": "building-for-indian-weather",
    "title": "What Makes a Building Ready for Indian Weather?",
    "excerpt": "Scorching summers, heavy monsoons, humidity and dust: building materials have to be ready for all of it.",
    "category": "Building Insights",
    "image": "/images/sbm/blog-indian-weather.jpg",
    "imageAlt": "SBM GOLD pipes, water tank, wall putty, uPVC profiles and windows on display",
    "product": "upvc-windows-doors",
    "date": "2026.11.16",
    "body": [
      {
        "type": "p",
        "text": "A building in India has to deal with a lot."
      },
      {
        "type": "p",
        "text": "Scorching summers. Heavy monsoons. Humidity. Dust. Strong sunlight. Sudden temperature changes."
      },
      {
        "type": "p",
        "text": "And somehow, the building is expected to keep standing through all of it."
      },
      {
        "type": "p",
        "text": "That’s why choosing building materials can't just be about how they look on day one. They have to be ready for what happens after the building is complete."
      },
      {
        "type": "p",
        "text": "A pipe has to handle moisture and pressure. A window has to deal with heat, rain and changing temperatures. A water tank sits under the sun for years. Outdoor materials have to face UV exposure, dust and weather without giving up easily."
      },
      {
        "type": "p",
        "text": "This is where material selection becomes more important than most people realise."
      },
      {
        "type": "p",
        "text": "The right material can mean fewer problems later, better performance and a building that continues to do its job long after the construction is over."
      },
      {
        "type": "p",
        "text": "At SBM Gold, we believe Indian conditions deserve Indian thinking."
      },
      {
        "type": "p",
        "text": "Our approach to building materials is built around strength, durability, performance and consistency—because materials shouldn't just be made for a building. They should be made for the environment that building has to live in."
      },
      {
        "type": "p",
        "text": "Because building for India means building for the weather, too."
      }
    ]
  },
  {
    "slug": "drip-irrigation-every-drop",
    "title": "We’re Running Out of Water. So Why Are We Still Watering Fields the Same Way?",
    "excerpt": "Drip irrigation delivers water closer to the roots, so every drop goes where the plant needs it.",
    "category": "Pipes",
    "image": "/images/sbm/blog-drip-irrigation.jpg",
    "imageAlt": "Drip irrigation line running between rows of vegetable plants",
    "product": "upvc-agri-pipes",
    "date": "2026.11.15",
    "body": [
      {
        "type": "p",
        "text": "Think about how much water a field needs not once, but throughout an entire growing season."
      },
      {
        "type": "p",
        "text": "Now think about how much of that water actually reaches the roots of the crop."
      },
      {
        "type": "p",
        "text": "For years, irrigation has often meant spreading water across an entire field. It works, but not all of that water reaches where it's needed. Some evaporates, some runs off, and some simply goes to waste."
      },
      {
        "type": "p",
        "text": "And when water becomes harder to depend on, every drop matters."
      },
      {
        "type": "p",
        "text": "This is where drip irrigation offers a smarter approach."
      },
      {
        "type": "p",
        "text": "Instead of flooding an entire field, drip systems deliver controlled amounts of water closer to the plant's root zone. In simple terms, water goes where the plant needs it, rather than where it doesn't."
      },
      {
        "type": "p",
        "text": "It gives farmers better control over irrigation while helping reduce unnecessary water loss. And with changing weather, rising input costs and increasing pressure on water resources, that kind of efficiency matters more than ever."
      },
      {
        "type": "p",
        "text": "At SBM Gold, we believe infrastructure should solve real problems—not just serve a purpose on paper."
      },
      {
        "type": "p",
        "text": "Our drip irrigation solutions are built around a simple idea: use water more intelligently, deliver it more precisely, and make every drop count."
      },
      {
        "type": "p",
        "text": "Because the future of agriculture won't only depend on growing more. It will depend on doing more with what we have."
      }
    ]
  },
  {
    "slug": "windows-and-home-temperature",
    "title": "Your Home Has a Temperature Problem. Your Windows Might Be Part of It.",
    "excerpt": "Why does one room feel comfortable while another feels like an oven? Sometimes the answer is the windows.",
    "category": "Doors & Windows",
    "image": "/images/sbm/feature-03.jpg",
    "imageAlt": "Wood-finish uPVC window overlooking hills at sunset",
    "product": "upvc-windows-doors",
    "date": "2026.11.14",
    "body": [
      {
        "type": "p",
        "text": "Ever wondered why one room in your home feels comfortable while another feels like an oven?"
      },
      {
        "type": "p",
        "text": "We usually blame the weather. Or the AC. But sometimes, the problem could be sitting right in front of us—the windows."
      },
      {
        "type": "p",
        "text": "Windows aren't just about bringing in sunlight and fresh air. They also play a role in how much heat enters or escapes your home. On a hot afternoon, poorly designed windows can let unwanted heat in, making your AC work harder. And in colder weather, the same windows can allow warmth to escape."
      },
      {
        "type": "p",
        "text": "That's where the right window system makes a difference."
      },
      {
        "type": "p",
        "text": "uPVC windows, when combined with the right profile, glazing, sealing and installation, can help reduce heat transfer and improve indoor comfort. They can also help reduce outside noise, making a room feel more comfortable in more ways than one."
      },
      {
        "type": "p",
        "text": "And that's something we often overlook."
      },
      {
        "type": "p",
        "text": "We choose windows for their colour, design and appearance. But a window is much more than a frame in a wall. It's part of how a building performs."
      },
      {
        "type": "p",
        "text": "At SBM Gold, we look at building materials differently. We don't believe a product should simply fill a space or look good on installation day. It should solve a real problem and keep performing long after the construction is complete."
      },
      {
        "type": "p",
        "text": "That's why our approach to uPVC profiles focuses on strength, insulation, durability and everyday performance—because the materials behind a comfortable home matter just as much as the things you see."
      },
      {
        "type": "p",
        "text": "We don't just make windows. We build the performance behind them."
      },
      {
        "type": "p",
        "text": "Because sometimes, the biggest difference to your home's comfort isn't another degree on the AC. It starts with the window."
      }
    ]
  },
  {
    "slug": "rooftop-water-tank-tough-job",
    "title": "The Tank on Your Roof Has a Tougher Job Than It Looks",
    "excerpt": "Summer heat, heavy monsoons, dust and humidity: the tank on your roof works harder than you think.",
    "category": "Water Tanks",
    "image": "/images/sbm/blog-water-tanks.jpg",
    "imageAlt": "Green and blue SBM GOLD water tanks",
    "product": "water-tanks",
    "date": "2026.11.13",
    "body": [
      {
        "type": "p",
        "text": "That big tank sitting quietly on your roof? It works harder than you think."
      },
      {
        "type": "p",
        "text": "Day after day, it faces scorching summer heat, heavy monsoons, dust, humidity and changing temperatures—all while storing the water your home or building depends on."
      },
      {
        "type": "p",
        "text": "Yet most of us don't think about it until something goes wrong."
      },
      {
        "type": "p",
        "text": "That's because a water tank is one of those essential parts of a building that is supposed to stay unnoticed. But being simple doesn't mean being easy."
      },
      {
        "type": "p",
        "text": "A good tank needs to handle the weight of stored water, constant weather exposure and years of regular use."
      },
      {
        "type": "p",
        "text": "And that's why choosing one isn't just about asking, “How much water can it hold?” It’s also about asking, “How reliably will it perform?”"
      },
      {
        "type": "p",
        "text": "Material quality, design, strength and manufacturing consistency all matter. Proper installation and regular cleaning matter too, especially when the tank is storing water that becomes part of our everyday lives."
      },
      {
        "type": "p",
        "text": "At SBM Gold, we believe water storage is about more than capacity. It's about building reliability into something people depend on every single day."
      },
      {
        "type": "p",
        "text": "Because the best water tank isn't the one you keep noticing. It's the one that quietly does its job—and gives you one less thing to worry about."
      }
    ]
  },
  {
    "slug": "hdpe-pipes-rust-crack-bend",
    "title": "A Pipe That Doesn’t Rust. Doesn’t Crack Easily. And Can Bend Without Breaking.",
    "excerpt": "Corrosion resistance, flexibility and strong joints: why HDPE has changed the conversation around modern piping.",
    "category": "Pipes",
    "image": "/images/sbm/blog-hdpe-pipes.jpg",
    "imageAlt": "Stacked SBM GOLD HDPE pipes",
    "product": "hdpe-pipes",
    "date": "2026.11.12",
    "body": [
      {
        "type": "p",
        "text": "Sounds almost too good to be a pipe, doesn't it? But that's exactly what makes HDPE pipes interesting."
      },
      {
        "type": "p",
        "text": "We usually don't think twice about the pipes carrying water to our homes, farms, factories, or construction sites. Most of them spend their entire lives underground, behind walls, or hidden inside infrastructure. Yet they are expected to deal with pressure, moisture, chemicals, changing temperatures, rough surroundings, and years of continuous use."
      },
      {
        "type": "p",
        "text": "That is where HDPE—High-Density Polyethylene—has changed the conversation around modern piping."
      },
      {
        "type": "h2",
        "text": "HDPE doesn't rust"
      },
      {
        "type": "p",
        "text": "One of its biggest advantages is something very simple: HDPE doesn't rust. Unlike traditional metal pipes, HDPE is naturally resistant to corrosion. This becomes particularly important in water infrastructure, agricultural systems, and industrial applications where pipes can remain exposed to moisture or come into contact with different chemicals over long periods."
      },
      {
        "type": "p",
        "text": "But corrosion resistance is only part of the story."
      },
      {
        "type": "h2",
        "text": "The real strength of HDPE lies in its flexibility"
      },
      {
        "type": "p",
        "text": "Think about installing a rigid pipe through uneven terrain. Every bend, change in direction, or movement in the ground can create additional stress. A rigid system may require more joints and fittings to accommodate those changes."
      },
      {
        "type": "p",
        "text": "HDPE behaves differently. Its flexibility allows it to accommodate bends and ground movement more effectively, making it suitable for applications where the surrounding conditions aren't always perfectly predictable."
      },
      {
        "type": "h2",
        "text": "And then there's durability"
      },
      {
        "type": "p",
        "text": "A pipe installed underground isn't living an easy life. It may face soil pressure, temperature changes, impact during handling, and continuous internal water pressure. The material needs to withstand these conditions without becoming a maintenance headache."
      },
      {
        "type": "p",
        "text": "That's why the material selection matters so much. HDPE pipes are known for their combination of strength, flexibility, corrosion resistance, and long-term performance, making them useful across a wide range of applications—from water supply and agriculture to industrial and infrastructure projects."
      },
      {
        "type": "h2",
        "text": "Fewer joints, fewer leaks"
      },
      {
        "type": "p",
        "text": "Another important advantage is the way HDPE pipe systems can be joined. Depending on the application, techniques such as butt fusion and electrofusion can create strong, reliable joints. Fewer mechanical joints can also mean fewer potential points of leakage in the system. And when you're dealing with water infrastructure, that matters."
      },
      {
        "type": "p",
        "text": "Because a piping system isn't only about moving water from one place to another. It's about doing it efficiently, reliably, and with as little interruption as possible."
      },
      {
        "type": "ul",
        "items": [
          "For agriculture, this can mean dependable water delivery across irrigation networks.",
          "For industries, it can mean transporting fluids through demanding environments.",
          "For water supply systems, it can mean building infrastructure designed for long-term service."
        ]
      },
      {
        "type": "p",
        "text": "Of course, no pipe is a magic solution for every application. The right product still depends on factors such as pressure requirements, diameter, installation conditions, temperature, application, and relevant standards."
      },
      {
        "type": "p",
        "text": "That's an important part of choosing any infrastructure product: don't just ask what the material can do. Ask whether it's the right material for the job."
      },
      {
        "type": "p",
        "text": "At SBM Gold, we see HDPE as more than another product in a catalogue. It represents what modern infrastructure increasingly demands—materials that are durable, adaptable, efficient, and designed with long-term performance in mind."
      },
      {
        "type": "p",
        "text": "Because sometimes, innovation isn't about making something complicated. Sometimes, it's about creating a material that can take on the challenges around it without giving up."
      },
      {
        "type": "ul",
        "items": [
          "It doesn't rust.",
          "It can handle movement.",
          "It can take on demanding conditions."
        ]
      },
      {
        "type": "p",
        "text": "And when it's designed, manufactured, and installed correctly, it can quietly keep doing what it was made to do—year after year."
      },
      {
        "type": "p",
        "text": "That's the kind of strength you don't always see. But infrastructure definitely feels the difference."
      }
    ]
  },
  {
    "slug": "what-quality-means-long-run",
    "title": "What Does “Quality” Actually Mean When You’re Manufacturing for the Long Run?",
    "excerpt": "Anyone can make a product that works today. The real challenge is making one that still works years from now.",
    "category": "Inside SBM GOLD",
    "image": "/images/sbm/emblem-05.jpg",
    "imageAlt": "SBM GOLD team checking uPVC profiles on the production floor",
    "product": "hdpe-pipes",
    "date": "2026.11.11",
    "body": [
      {
        "type": "p",
        "text": "Anyone can make a product that works today. The real challenge is making one that still works years from now."
      },
      {
        "type": "p",
        "text": "That’s where the real meaning of quality begins."
      },
      {
        "type": "p",
        "text": "In manufacturing, it’s easy to focus on what can be checked today—the finish, dimensions, specifications, strength and appearance. But for infrastructure products, the bigger test comes much later. Once a pipe is inside a wall or underground, nobody is thinking about it. It simply has to keep doing its job, year after year."
      },
      {
        "type": "p",
        "text": "And that kind of reliability doesn't happen by accident."
      },
      {
        "type": "h2",
        "text": "It starts with the raw material"
      },
      {
        "type": "p",
        "text": "It starts much before the finished product reaches the production line. It starts with the raw material. Its quality and consistency can influence strength, durability, flexibility, resistance and long-term performance. Two products may look almost identical, but what goes into making them can create a very different experience over time."
      },
      {
        "type": "h2",
        "text": "Then comes precision"
      },
      {
        "type": "p",
        "text": "In manufacturing, small things matter. Temperature control, dimensions, wall thickness, extrusion, cooling and finishing—all of these stages influence the final product. A small variation may seem insignificant in one unit, but repeated across thousands of products, consistency becomes a serious responsibility."
      },
      {
        "type": "p",
        "text": "That’s why making one good product is not the real achievement. Making thousands of products with the same level of reliability, batch after batch, is."
      },
      {
        "type": "h2",
        "text": "Testing for the real world"
      },
      {
        "type": "p",
        "text": "Quality testing plays an equally important role. It isn't simply a final check before a product leaves the factory. It is about understanding how that product will perform under real-world conditions—whether it can handle pressure, resist impact, maintain dimensional accuracy and deliver the performance it was designed for."
      },
      {
        "type": "p",
        "text": "For infrastructure products, this matters even more. Once installed behind walls, beneath floors or underground, access is difficult. If something fails, the cost rarely stops at replacing the product. There can be repairs, labour, reconstruction, downtime and damage to the surrounding structure."
      },
      {
        "type": "p",
        "text": "So when experienced builders and contractors talk about quality, they aren't simply talking about a better product. They're talking about fewer problems later."
      },
      {
        "type": "p",
        "text": "At SBM Gold, we believe quality has to be built into the entire manufacturing process—from material selection and product design to production, testing, inspection and final delivery. It isn't something that can simply be added at the end."
      },
      {
        "type": "p",
        "text": "Because when a product leaves the factory, it carries more than specifications. It carries the manufacturer's confidence. And once that product becomes part of a home, hospital, commercial building, industrial facility or agricultural project, that confidence becomes the customer's."
      },
      {
        "type": "p",
        "text": "That's what manufacturing for the long run means to us. Not just making something that works today, but creating something people can continue to trust tomorrow."
      },
      {
        "type": "p",
        "text": "Because real quality isn't measured by how a product looks when it leaves the factory. It's measured by how well it performs when nobody is watching."
      }
    ]
  },
  {
    "slug": "most-important-part-of-a-building",
    "title": "The Most Important Part of a Building Is the One You'll Never See",
    "excerpt": "Hidden behind walls, beneath floors and underground is a network that keeps every building running.",
    "category": "Building Insights",
    "image": "/images/sbm/blog-hidden-infrastructure.jpg",
    "imageAlt": "SBM GOLD windows, water tanks, pipes and wall putty on a grassy hill",
    "product": "hdpe-pipes",
    "date": "2026.11.10",
    "body": [
      {
        "type": "p",
        "text": "“Wow, this building looks incredible.”"
      },
      {
        "type": "p",
        "text": "It's the first thing people say when they step into a newly completed home, office, hospital, or commercial space. They admire the architecture, the interiors, the lighting, and every carefully chosen detail. But almost nobody stops to think about what truly keeps that building running."
      },
      {
        "type": "p",
        "text": "Because the most important part of a building isn't what you see. It's what you never will."
      },
      {
        "type": "p",
        "text": "Hidden behind the walls, beneath the floors, and underground is an entire network working silently every day. It carries water, supports daily life, and keeps homes, offices, schools, hospitals, and industries functioning without interruption."
      },
      {
        "type": "p",
        "text": "When everything works perfectly, nobody notices. But the moment something goes wrong, everything changes."
      },
      {
        "type": "p",
        "text": "A small leak can become damaged walls. A weak pipeline can disrupt an entire building. What seemed like a minor compromise during construction can quickly turn into repairs, delays, and costs far greater than the money saved in the first place."
      },
      {
        "type": "p",
        "text": "That's why experienced builders know that a building's true strength isn't defined by its finishes—it's defined by the quality of the components hidden beneath them."
      },
      {
        "type": "p",
        "text": "Anyone can create a building that looks impressive on day one. The real challenge is building one that performs just as well years later."
      },
      {
        "type": "p",
        "text": "That reliability doesn't happen by chance. It begins with every decision made long before the building is complete—the materials selected, the manufacturing standards followed, and the quality checks carried out before a product ever reaches the construction site."
      },
      {
        "type": "p",
        "text": "These are the things people rarely see. But they're the reason buildings continue to perform without demanding attention."
      },
      {
        "type": "p",
        "text": "At SBM Gold, we believe quality isn't just about manufacturing products that meet today's expectations. It's about creating solutions that continue to deliver confidence for years after installation."
      },
      {
        "type": "p",
        "text": "Every pipe, every water tank, and every infrastructure product plays a role that goes far beyond its purpose. It becomes part of a home where families create memories, a hospital where lives are cared for, a school where children learn, or a business that depends on uninterrupted operations."
      },
      {
        "type": "p",
        "text": "That's a responsibility we never take lightly. In construction, it's easy to celebrate what catches the eye. But the projects that truly stand the test of time are built on decisions nobody applauds—the right material, the right process, and an uncompromising commitment to quality."
      },
      {
        "type": "p",
        "text": "Because the best infrastructure is never noticed. It simply works."
      },
      {
        "type": "p",
        "text": "And that's why the most important part of a building will always be the one you'll never see."
      }
    ]
  },
  {
    slug: "choosing-upvc-windows",
    title: "How to Choose the Right uPVC Window for Your Home",
    excerpt: "Sliding, casement or tilt & turn? Here is how the main window styles differ and where each one works best.",
    category: "Doors & Windows",
    image: "/images/sbm/blog-choosing-windows.jpg",
    imageAlt: "Bright living room with large windows looking onto a garden",
    product: "upvc-windows-doors",
    date: "2026.11.02",
    body: [
      {
        type: "p",
        text: "A window is one of the few parts of a home you use every day and rarely replace. The right style depends on the room, the space around the opening and how much air you want to let in.",
      },
      { type: "h2", text: "Sliding windows" },
      {
        type: "p",
        text: "Sliding windows move along a track, so they never swing into the room or out over a walkway. That makes them a practical choice for balconies, wide openings and rooms where space near the window is limited.",
      },
      { type: "h2", text: "Casement windows" },
      {
        type: "p",
        text: "Casement windows are hinged at the side and open like a door. Because the whole sash swings clear, they let in plenty of fresh air. They do need clear space to open, so check what sits around the window first.",
      },
      { type: "h2", text: "Tilt & turn windows" },
      {
        type: "p",
        text: "Tilt & turn windows work in two ways. Tilt the top inward for ventilation, or turn the whole window inward to open it fully. Opening inward also makes the outside of the glass easy to reach for cleaning, which helps on upper floors.",
      },
      { type: "h2", text: "What to check before you decide" },
      {
        type: "ul",
        items: [
          "How much space there is to open the window, inside and outside",
          "How much ventilation the room needs",
          "How easily you can reach the glass for cleaning",
          "Whether the room faces a busy road or strong afternoon sun",
        ],
      },
      {
        type: "p",
        text: "All SBM GOLD uPVC windows are built on multi-chambered profiles designed to European standards, with insulation against heat and outdoor noise. Our range also includes villa windows, and our team can help you work out which style suits each room.",
      },
    ],
  },
  {
    slug: "hdpe-or-upvc-pipes",
    title: "HDPE or uPVC Pipes: How to Decide Which You Need",
    excerpt: "Both carry water reliably, but they are made for different jobs. A simple guide to choosing the right pipe.",
    category: "Pipes",
    image: "/images/sbm/emblem-01.jpg",
    imageAlt: "Pipe extrusion line at the SBM GOLD manufacturing plant",
    product: "hdpe-pipes",
    date: "2026.10.20",
    body: [
      {
        type: "p",
        text: "HDPE and uPVC pipes are often mentioned together, but they do different jobs. Choosing well comes down to where the pipe is going and what it needs to carry.",
      },
      { type: "h2", text: "When to choose HDPE" },
      {
        type: "p",
        text: "HDPE pipes suit water supply, industrial and infrastructure work. SBM GOLD makes them from 20mm to 630mm to IS:4984. Sections are butt-welded, which gives a seamless joint and a leak-free line, and that is especially useful on long runs.",
      },
      { type: "h2", text: "When to choose uPVC" },
      {
        type: "p",
        text: "uPVC is a common choice for plumbing in homes and buildings. Our high-pressure solvent weld pipes are made to IS:4985 and are MCGM approved for potable water. They also cost 40–50% less than G.I., which makes a real difference across a whole building.",
      },
      { type: "h2", text: "What about farms?" },
      {
        type: "p",
        text: "For agricultural use, look at pipes made for the job. Our range includes agri, boring and drip irrigation pipes.",
      },
      { type: "h2", text: "A quick way to decide" },
      {
        type: "ul",
        items: [
          "Plumbing inside a home or building: uPVC",
          "Water supply lines, industrial or infrastructure work: HDPE",
          "Fields, borewells and drip systems: agri, boring and drip irrigation pipes",
        ],
      },
      {
        type: "p",
        text: "Every project is different, so share your requirements with our team and we will help you choose the right pipe and size.",
      },
    ],
  },
  {
    slug: "choosing-a-water-tank",
    title: "Choosing a Water Tank: Capacity, Layers and Colour",
    excerpt: "Three simple questions that help you pick a tank that suits your home or building.",
    category: "Water Tanks",
    image: "/images/sbm/feature-02.jpg?v=3",
    imageAlt: "SBM GOLD water tanks in black, blue, white, orange and green",
    product: "water-tanks",
    date: "2026.10.05",
    body: [
      {
        type: "p",
        text: "A water tank is easy to overlook until it causes a problem. Before you buy, it helps to answer three questions: how much water you need, how the tank is built, and where it will sit.",
      },
      { type: "h2", text: "How much capacity do you need?" },
      {
        type: "p",
        text: "Think about how many people use the water each day, how often your supply refills the tank, and how much space and support you have on site. SBM GOLD tanks range from 100L to 10,000L, so there are options from small homes to larger buildings.",
      },
      { type: "h2", text: "How many layers?" },
      {
        type: "p",
        text: "Our roto-moulded tanks come in 2, 3 and 4 layers. If you are unsure which suits your site, our team can talk you through the options.",
      },
      { type: "h2", text: "Which colour?" },
      {
        type: "p",
        text: "Our tanks are available in green, blue, black and white, so you can choose what suits your building.",
      },
      { type: "h2", text: "What to look for in any tank" },
      {
        type: "ul",
        items: [
          "Food-grade material for storing water",
          "Anti-bacterial properties",
          "UV resistance if the tank will sit in direct sun",
          "A capacity that suits your daily use and supply",
        ],
      },
      {
        type: "p",
        text: "SBM GOLD water tanks are food-grade, UV-resistant and anti-bacterial. Tell us about your building and we will help you choose the right size.",
      },
    ],
  },
  {
    slug: "why-wpc-door-frames",
    title: "Why Choose WPC Door Frames?",
    excerpt: "Damp and termites are two of the biggest problems for door frames. Here is how WPC helps with both.",
    category: "Doors & Windows",
    image: "/images/sbm/product-02.jpg",
    imageAlt: "SBM GOLD WPC door frame",
    product: "wpc-door-frames",
    date: "2026.09.18",
    body: [
      {
        type: "p",
        text: "A door frame has to stay strong and straight for years, often in places that see plenty of moisture. Damp and termites are two common problems for frames, which is why many builders and homeowners look at Wood Plastic Composite, or WPC.",
      },
      { type: "h2", text: "Made for damp areas" },
      {
        type: "p",
        text: "SBM GOLD WPC door frames are 100% waterproof, which makes them a sensible choice wherever moisture is a concern, such as bathrooms, kitchens and ground-floor rooms.",
      },
      { type: "h2", text: "Termite-proof" },
      {
        type: "p",
        text: "Termites can quietly damage a frame long before you notice. Our WPC frames are termite-proof, so that is one less thing to worry about.",
      },
      { type: "h2", text: "Ready to install and paint" },
      {
        type: "p",
        text: "The frames arrive ready to install and ready to paint, so you can match them to the rest of the room.",
      },
      { type: "h2", text: "Choosing a size" },
      {
        type: "ul",
        items: ["5×2.5 inches", "4×2.5 inches", "3×2 inches"],
      },
      {
        type: "p",
        text: "Not sure which size suits your opening? Our team can help you choose before you order.",
      },
    ],
  },
  {
    slug: "wall-putty-before-painting",
    title: "Why Wall Putty Matters Before You Paint",
    excerpt: "A good paint finish starts with the surface underneath. Here is what wall putty does and what to look for.",
    category: "Wall Putty",
    image: "/images/sbm/product-wall-putty-centered.jpg",
    imageAlt: "SBM GOLD wall putty bags",
    product: "wall-putty",
    date: "2026.08.30",
    body: [
      {
        type: "p",
        text: "Paint shows what is underneath it. Small dents, rough patches and uneven plaster can all remain visible after the final coat. Wall putty fills and smooths the surface first, so the paint has an even base.",
      },
      { type: "h2", text: "What to look for in a wall putty" },
      {
        type: "ul",
        items: [
          "A smooth, refined finish",
          "Good spread, so it is easy to work with",
          "Strong adhesion to the wall",
          "Suitability for the wall you are working on, interior or exterior",
        ],
      },
      { type: "h2", text: "Prepare the wall first" },
      {
        type: "p",
        text: "Putty works best on a clean surface. Remove dust, loose material and old flaking paint before you start, then follow the instructions on the pack for mixing, coats and drying time.",
      },
      { type: "h2", text: "About SBM GOLD Wall Putty" },
      {
        type: "p",
        text: "SBM GOLD Wall Putty is white cement based and made for both interior and exterior walls. It is scratch, UV and water resistant, and helps reduce cracking. From rough to refined.",
      },
    ],
  },
  {
    slug: "inside-quality-control",
    title: "Inside SBM GOLD Quality Control",
    excerpt: "Certification, automated extrusion and batch checks: how we keep every profile true to spec.",
    category: "Inside SBM GOLD",
    image: "/images/sbm/quality-01.jpg",
    imageAlt: "SBM GOLD quality inspector measuring a uPVC profile with a caliper",
    product: "upvc-windows-doors",
    date: "2026.08.12",
    body: [
      {
        type: "p",
        text: "Windows and pipes are expected to perform for years, so consistency matters from the very first metre. Here are some of the ways we hold our products to spec.",
      },
      { type: "h2", text: "Certified processes" },
      {
        type: "p",
        text: "SBM GOLD is ISO and BIS certified, including ISO 9001:2015 and ISO 4427.",
      },
      { type: "h2", text: "Checks on every batch" },
      {
        type: "p",
        text: "Caliper and wall-thickness checks on every batch keep each profile true to spec.",
      },
      { type: "h2", text: "Automated extrusion" },
      {
        type: "p",
        text: "PLC-controlled lines hold every profile wall uniform, metre after metre.",
      },
      { type: "h2", text: "Protected on the way to site" },
      {
        type: "p",
        text: "A factory-applied protective film keeps profiles scratch-free from our plant to your site.",
      },
      {
        type: "p",
        text: "All of this happens at our 2,25,000 sq ft manufacturing facility, which has a capacity of 22,000 MT a year and supplies a network of 300+ dealers.",
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((post) => post.slug === slug);

export const getOtherPosts = (post: BlogPost, count = 3) => posts.filter((p) => p.slug !== post.slug).slice(0, count);

export function readingTime(post: BlogPost) {
  const words = post.body
    .flatMap((block) => (block.type === "ul" ? block.items : [block.text]))
    .join(" ")
    .split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}
