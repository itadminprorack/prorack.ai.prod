// Generates buyer-guide comparison pages (answer-first, tables, FAQs) from the data below,
// reusing the header, footer and company identity of solutions.html.
// Run: node scripts/generate-guide-pages.mjs  (then npm run check / npm run build)
// Every figure here is taken from the published system pages; capacities are indicative.
import fs from 'node:fs';

const O = 'https://prorack.ai';
const UPDATED = '2026-11-24'; // default; a guide with its own `published` / `updated` dates overrides it
const humanDate = d => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const esc = s => s.replace(/&(?!amp;|lt;|gt;|quot;|#)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const guides = [
  {
    file: 'pallet-racking-types-compared.html',
    title: 'Pallet Racking Types: Selective, VNA, Drive-In & Flow | ProRack Storage Solutions',
    h1: 'Pallet racking types compared',
    eyebrow: 'Buying guide / Pallet racking',
    description: 'Compare selective, wide-aisle, VNA, drive-in and pallet flow racking by pallet access, aisle width, storage density, stock rotation and handling equipment.',
    image: 'assets/editorial-photography/narrow-aisle-multi-bay-racking.webp',
    alt: 'Very narrow aisle pallet racking in a high-bay warehouse',
    answer: 'The right pallet racking depends on how many SKUs you store, how many pallets you hold per SKU, how stock must rotate and what forklifts you use. Selective and wide-aisle racking give access to every pallet; very narrow-aisle (VNA) racking keeps that access while fitting about 40% to 45% more pallets; drive-in racking stores about 60% to 80% more pallets than selective but only gives access lane by lane; pallet flow racking enforces strict first-in, first-out rotation.',
    table: {
      caption: 'Indicative comparison. Final layouts and capacities are confirmed by project-specific design to EN 15512 and IS 800.',
      head: ['System', 'Pallet access', 'Aisle width', 'Storage density', 'Stock rotation', 'Handling equipment', 'Best for'],
      rows: [
        ['<a href="selective-pallet-racking.html">Selective pallet racking</a>', 'Every pallet', 'About 3.0 to 3.8 m', 'Baseline', 'Any (FIFO or LIFO)', 'Counterbalance and reach forklifts', 'Many SKUs, FMCG, retail distribution, cold stores'],
        ['<a href="wide-aisle-racking.html">Wide-aisle racking</a>', 'Every pallet', '3.0 to 3.8 m', 'Baseline', 'Any (FIFO or LIFO)', 'Counterbalance and reach forklifts, two-way traffic', '3PL and busy dispatch areas with several forklifts'],
        ['<a href="vna-racking.html">VNA racking</a>', 'Every pallet', 'Down to about 1.5 m', 'About 40% to 45% higher than conventional', 'Any (FIFO or LIFO)', 'Guided turret trucks or man-up order pickers', 'High land-cost sites, pharma, e-commerce hubs'],
        ['<a href="drive-in-racking.html">Drive-in / drive-through</a>', 'Front pallet of each lane', 'No aisles between lanes', 'About 60% to 80% more pallets than selective', 'LIFO (drive-in) or FIFO (drive-through)', 'Forklifts driving into the lanes', 'Cold storage, bulk stock of few SKUs'],
        ['<a href="flow-racking.html">Pallet flow racking</a>', 'Front pallet of each lane', 'Loading aisle and picking aisle', 'Dense, lanes several pallets deep', 'Strict FIFO', 'Forklifts at the loading and picking faces', 'Perishables, pharmaceutical batches, fast picking'],
      ],
    },
    sections: [
      ['How to choose in five questions', `<ol>
        <li><strong>How many SKUs, and how many pallets per SKU?</strong> Many SKUs with few pallets each point to selective, wide-aisle or VNA racking. Few SKUs with many pallets each point to drive-in or pallet flow.</li>
        <li><strong>Does stock have to rotate first-in, first-out?</strong> Expiry dates and batches favour pallet flow or drive-through racking. Drive-in racking works last-in, first-out.</li>
        <li><strong>How expensive is floor space?</strong> When land or cold-store volume is costly, VNA (with access to every pallet) or drive-in (bulk) packs more pallets into the same building.</li>
        <li><strong>What forklifts do you have or plan?</strong> Selective and wide-aisle racking work with standard counterbalance and reach trucks. VNA needs guided turret trucks and a very flat floor slab.</li>
        <li><strong>How tall is the building?</strong> VNA layouts can use heights of 18 m and more; standard layouts are set by the reach of your forklifts.</li>
      </ol>`],
      ['Mixing systems in one warehouse', '<p>Most warehouses combine systems: selective or VNA racking for the full SKU range, drive-in or flow lanes for fast-moving bulk lines, and <a href="mezzanine-floors.html">mezzanine floors</a> or <a href="multi-tier-shelving.html">multi-tier shelving</a> for small-item picking. ProRack engineers the whole layout together in Tekla Structures and RSTAB so the systems, aisles and handling equipment fit the building.</p>'],
    ],
    faq: [
      ['Which pallet racking gives the most storage?', 'Drive-in racking stores about 60% to 80% more pallets than selective racking, but only the front pallet of each lane is accessible. If you need access to every pallet, very narrow-aisle (VNA) racking gives about 40% to 45% more pallets than a conventional wide-aisle layout.'],
      ['What is the difference between selective and VNA racking?', 'Both give direct access to every pallet. Selective racking uses aisles of about 3.0 to 3.8 m for standard counterbalance and reach forklifts. VNA racking reduces aisles to about 1.5 m and uses guided turret trucks, which needs a very flat floor but stores more pallets on the same footprint.'],
      ['Which racking is best for FIFO stock rotation?', 'Pallet flow racking gives strict first-in, first-out rotation because pallets loaded at the back roll forward to the picking face. Drive-through racking also works FIFO when loaded from one side and picked from the other.'],
      ['Which racking suits cold storage?', 'Cold stores are expensive per cubic metre, so dense systems are common: drive-in racking for bulk pallets of few SKUs, or VNA racking when every pallet must stay accessible. The choice depends on the number of SKUs and how stock rotates.'],
    ],
  },
  {
    file: 'mezzanine-vs-multi-tier-shelving.html',
    updated: '2026-12-09',
    title: 'Mezzanine Floor vs Multi-Tier Shelving: Which to Choose | ProRack Storage Solutions',
    h1: 'Mezzanine floor vs multi-tier shelving',
    eyebrow: 'Buying guide / Using building height',
    description: 'Mezzanine floors add an open structural floor; multi-tier shelving builds picking levels into the shelving. Compare structure, loads, uses and flexibility.',
    image: 'assets/editorial-photography/mezzanine-floors.webp',
    alt: 'Industrial warehouse mezzanine floor platform structure',
    answer: 'Both use the height of your building. A mezzanine floor is an independent structural steel floor that creates open space for storage, offices, packing or assembly, designed for floor loads from 350 kg/m² to 2,000 kg/m² and more. Multi-tier shelving builds 2 to 4 picking levels into the shelving itself, with walkways between the shelves, and suits hand-picking of small items.',
    table: {
      caption: 'Indicative comparison. Loads and layouts are confirmed by project-specific structural design.',
      head: ['', 'Mezzanine floor', 'Multi-tier shelving'],
      rows: [
        ['Structure', 'Free-standing steel floor or rack-supported platform', 'Shelving uprights carry the walkways of the upper levels'],
        ['Upper level used for', 'Open floor: storage, offices, packing, assembly, staging', 'Picking aisles between shelves'],
        ['Levels', 'Usually one additional floor', '2 to 4 picking levels'],
        ['Loads', '350 kg/m² to 2,000 kg/m² and more', 'Set by shelf load and walkway design'],
        ['Decking', 'Heavy-duty grating, chequered plate or particle board', 'Steel mesh or timber walkways'],
        ['Best for', 'Sorting hubs, office-over-storage, assembly lines, buffer staging', 'Spare parts, apparel, hardware, electrical items'],
      ],
    },
    sections: [
      ['Which one fits your warehouse?', `<ul>
        <li><strong>Choose a <a href="mezzanine-floors.html">mezzanine floor</a></strong> when you need open floor area that can change use over time, carry heavy loads or host offices, packing stations or machinery.</li>
        <li><strong>Choose <a href="multi-tier-shelving.html">multi-tier shelving</a></strong> when the upper levels are only for picking many small SKUs by hand and you want storage and access in one structure.</li>
        <li><strong>Combine them</strong> when you need both: shelving on a mezzanine floor, or pallet racking below a rack-supported mezzanine.</li>
      </ul>
      <p>Choosing between the two mezzanine structures? See <a class="text-link" href="rack-supported-vs-free-standing-mezzanine.html">rack-supported vs free-standing mezzanine</a>.</p>`],
      ['Safety and approvals', '<p>Both systems are designed with stairs, handrails, gates and toe boards, and sprinkler integration is coordinated with the building fire design. Requirements for approvals vary by state and building use, so check with your local authority and fire consultant early. ProRack prepares the structural design and drawings in Tekla Structures and RSTAB as part of the project.</p>'],
    ],
    faq: [
      ['Is a mezzanine floor or multi-tier shelving better for picking?', 'Multi-tier shelving is usually better for hand-picking many small items, because the shelving and walkways form picking aisles on 2 to 4 levels. A mezzanine floor is better when the upper level needs open space for storage, offices, packing or assembly.'],
      ['How much load can a mezzanine floor carry?', 'ProRack mezzanine floors are designed for floor loads from 350 kg/m² to 2,000 kg/m² and more. The design load is set from the intended use and confirmed in the structural design.'],
      ['Can multi-tier shelving be built on a mezzanine?', 'Yes. Shelving can be installed on a mezzanine floor, and pallet racking can sit below a rack-supported mezzanine. The structure is designed for the combined loads.'],
    ],
  },
  {
    // Added after Search Console showed people searching "rack supported mezzanine vs self supporting
    // mezzanine" and "pallet rack mezzanine vs freestanding mezzanine" with no page answering it.
    file: 'rack-supported-vs-free-standing-mezzanine.html',
    published: '2026-12-09',
    updated: '2026-12-09',
    title: 'Rack-Supported vs Free-Standing Mezzanine: Which to Pick | ProRack Storage Solutions',
    h1: 'Rack-supported vs free-standing mezzanine',
    eyebrow: 'Buying guide / Mezzanine structures',
    description: 'A rack-supported mezzanine uses the racking below as its structure; a free-standing (self-supporting) mezzanine has its own steel frame. Compare both.',
    image: 'assets/editorial-photography/mezzanines-rack-clad.webp',
    alt: 'Free-standing steel mezzanine with stairs and handrails above an open warehouse floor',
    answer: 'A rack-supported mezzanine, also called a pallet rack mezzanine, uses the storage racking below as its structure, so the rack uprights carry the floor. A free-standing mezzanine, also called a self-supporting, structural or steel mezzanine, has its own columns and beams and leaves an open floor below. Choose rack-supported when the area below will always hold racking; choose free-standing when you need open space below or a layout that can change. ProRack designs both for floor loads from 350 kg/m² to 2,000 kg/m² and more.',
    table: {
      caption: 'Indicative comparison. Loads, column grids and costs are confirmed by project-specific structural design to EN 15512 and IS 800.',
      head: ['', 'Rack-supported mezzanine', 'Free-standing mezzanine'],
      rows: [
        ['Also called', 'Pallet rack mezzanine, rack-supported platform', 'Self-supporting, structural steel or steel mezzanine'],
        ['What carries the floor', 'The racking or shelving uprights below', 'Its own steel columns and beams'],
        ['Space below', 'Racking or shelving aisles', 'Open floor for racking, packing, offices or assembly'],
        ['Column positions', 'Set by the rack bays and aisles', 'Wider grid, placed around the layout and the floor slab'],
        ['Changing the layout later', 'Floor and racking change together', 'Racking or work areas below can change without touching the floor'],
        ['Floor loads', '350 kg/m² to 2,000 kg/m² and more, set by use', '350 kg/m² to 2,000 kg/m² and more, set by use'],
        ['Decking', 'Heavy-duty grating, chequered plate or particle board', 'Heavy-duty grating, chequered plate or particle board'],
        ['Best for', 'Picking floors above pallet or shelving storage', 'Offices over storage, packing and sorting areas, assembly lines, buffer staging'],
      ],
    },
    sections: [
      ['Which one fits your warehouse?', `<ul>
        <li><strong>Choose a rack-supported mezzanine</strong> when the floor below will always be used for racking or shelving. The racking does two jobs, storage and structure, so no separate steel frame is needed.</li>
        <li><strong>Choose a free-standing mezzanine</strong> when you need an open floor below, want to move racking or work areas later, or plan offices, packing lines or machinery on either level.</li>
        <li><strong>Not sure?</strong> Share the building plan, clear height and what each level will be used for. ProRack engineers compare both options for your layout before you decide.</li>
      </ul>`],
      ['What to check before you decide', `<ol>
        <li><strong>Use of each level.</strong> What will sit on the new floor and what will happen below it sets the design load and the structure type.</li>
        <li><strong>Clear height.</strong> The building needs enough height for safe working space both below and above the new floor.</li>
        <li><strong>Floor slab.</strong> Both types bring point loads onto the slab through base plates, so slab details are checked in the structural design.</li>
        <li><strong>Access and safety.</strong> Stairs, handrails, pallet gates, toe boards and loading points are designed with the floor.</li>
        <li><strong>Fire and approvals.</strong> Sprinkler integration is coordinated with the building fire design. Requirements vary by state and building use, so check with your local authority and fire consultant early.</li>
      </ol>`],
      ['How ProRack delivers mezzanines', '<p>ProRack designs free-standing and rack-supported mezzanines in Tekla Structures and RSTAB, manufactures them in Hyderabad and installs them across India. See <a class="text-link" href="mezzanine-floors.html">mezzanine floors</a> for specifications, or compare a mezzanine with <a class="text-link" href="mezzanine-vs-multi-tier-shelving.html">multi-tier shelving</a>.</p>'],
    ],
    faq: [
      ['What is the difference between a rack-supported and a free-standing mezzanine?', 'A rack-supported mezzanine uses the storage racking below as its structure. A free-standing mezzanine has its own steel columns and beams, so the floor below stays open and can be used for anything.'],
      ['Is a pallet rack mezzanine the same as a rack-supported mezzanine?', 'Yes. Both names describe a mezzanine floor carried by the pallet racking or shelving below it.'],
      ['Is a self-supporting mezzanine the same as a free-standing or structural mezzanine?', 'Yes. Self-supporting, free-standing, structural and steel mezzanine are names for a mezzanine with its own steel frame that does not rely on racking for support.'],
      ['Which is cheaper, a rack-supported or a free-standing mezzanine?', 'When the area below will hold racking anyway, a rack-supported mezzanine is often more economical because the racking also carries the floor. When you need open space below or flexibility to change the layout, a free-standing mezzanine is usually better value. ProRack prices both for your layout in the quotation.'],
      ['What floor loads can a mezzanine carry?', 'ProRack designs both types for floor loads from 350 kg/m² to 2,000 kg/m² and more. The design load is set from the intended use and confirmed in the structural design.'],
    ],
  },
  {
    "file": "best-storage-solutions-india.html",
    "published": "2026-12-10",
    "updated": "2026-12-11",
    "title": "Best Warehouse Storage Solutions in India: How to Choose | ProRack Storage Solutions",
    "h1": "How to choose the best warehouse storage solutions in India",
    "eyebrow": "Buying guide / Choosing a storage partner",
    "description": "How to choose the best warehouse storage solutions and racking manufacturer in India: the right system, design codes, installation, safety and cost.",
    "image": "assets/editorial-photography/solutions-warehouse-overview.webp",
    "alt": "Aerial view of pallet racking rows and forklifts in a large warehouse",
    "answer": "The best storage solution is the one engineered for your stock, your building and your handling equipment, then made and installed to recognised codes. Choose the system from your SKUs, pallets per SKU, stock rotation and building height. Then choose a supplier that designs to EN 15512 and IS 800 with IS 1893 seismic checks, manufactures under quality control, installs with trained crews and supports inspections after handover.",
    "table": {
      "title": "Which storage solution fits which need",
      "caption": "Indicative guide. The final choice is confirmed by a site survey and project-specific structural design.",
      "head": [
        "Storage solution",
        "Best for",
        "Main trade-off"
      ],
      "rows": [
        [
          "<a href=\"selective-pallet-racking.html\">Selective pallet racking</a>",
          "Many SKUs and access to every pallet",
          "Needs an aisle for every two rows of racking"
        ],
        [
          "<a href=\"wide-aisle-racking.html\">Wide-aisle racking</a>",
          "Busy dispatch areas with several forklifts",
          "Lowest storage density"
        ],
        [
          "<a href=\"vna-racking.html\">VNA racking</a>",
          "Expensive land and tall buildings, with every pallet accessible",
          "Needs guided trucks and a very flat floor"
        ],
        [
          "<a href=\"double-deep-racking.html\">Double-deep racking</a>",
          "Two or more pallets per SKU",
          "Needs double-deep reach trucks; front pallet comes out first"
        ],
        [
          "<a href=\"push-back-racking.html\">Push-back racking</a>",
          "Several pallets per SKU, one aisle, standard forklifts",
          "Last-in, first-out only"
        ],
        [
          "<a href=\"drive-in-racking.html\">Drive-in and drive-through racking</a>",
          "Bulk stock of few SKUs, cold stores",
          "Only the front pallet of each lane is accessible"
        ],
        [
          "<a href=\"pallet-shuttle-racking.html\">Pallet shuttle racking</a>",
          "Deep lanes, cold stores, FIFO or LIFO",
          "Needs shuttles and battery charging"
        ],
        [
          "<a href=\"flow-racking.html\">Pallet and carton flow racking</a>",
          "Strict FIFO, perishables and fast picking",
          "Higher cost per position"
        ],
        [
          "<a href=\"mobile-racking.html\">Mobile racking and mobile shelving</a>",
          "Maximum density with access to every pallet or shelf",
          "Only one aisle is open at a time"
        ],
        [
          "<a href=\"asrs-racking.html\">ASRS racking</a>",
          "High throughput, long hours and scarce labour",
          "Higher investment; layout fixed early"
        ],
        [
          "<a href=\"rack-clad-buildings.html\">Rack-clad buildings</a>",
          "New tall, dense or automated warehouses",
          "The building is designed around the storage"
        ],
        [
          "<a href=\"cold-storage-racking.html\">Cold storage racking</a>",
          "Chilled and frozen stores",
          "Designed for low temperatures and insulated floors"
        ],
        [
          "<a href=\"mezzanine-floors.html\">Mezzanine floors</a>",
          "Extra floor area for storage, offices or packing",
          "Floor loads and approvals are fixed at design"
        ],
        [
          "<a href=\"multi-tier-shelving.html\">Multi-tier shelving</a>",
          "Hand-picking on several levels",
          "Walkways and stairs take some space"
        ],
        [
          "<a href=\"shelving-systems.html\">Long span and boltless shelving</a>",
          "Cartons, spares and parts picked by hand",
          "Not for forklift-loaded pallets"
        ],
        [
          "<a href=\"cantilever-racking.html\">Cantilever racking</a>",
          "Pipes, steel sections, timber and long goods",
          "Not for pallets"
        ],
        [
          "<a href=\"specialised-storage-racks.html\">Specialised storage racks</a>",
          "Coils, sheets, dies, tyres, drums and cable reels",
          "Each rack is engineered for one type of load"
        ],
        [
          "<a href=\"stackable-nesting-racks.html\">Stackable and nesting racks</a>",
          "Portable, temporary or supply-chain storage",
          "Stack height is limited by the load and floor"
        ]
      ]
    },
    "sections": [
      [
        "What makes a storage partner the best for you",
        "<ol>\n        <li><strong>Engineering, not catalogue selling.</strong> The layout starts from your SKU, pallet, load and throughput data and is checked with a 3D model and structural calculations.</li>\n        <li><strong>Recognised design codes.</strong> Pallet racking designed to EN 15512, steel to IS 800, and seismic checks to IS 1893 for the seismic zone of your site, with load signage on every bay.</li>\n        <li><strong>Controlled manufacturing.</strong> Traceable steel, punching and welding tolerances, and coating thickness checked before dispatch.</li>\n        <li><strong>Trained installation.</strong> Plumb and alignment checks, anchor tests and handover documents, not just assembly.</li>\n        <li><strong>Support after handover.</strong> Periodic rack inspections, repair of damaged parts and engineering review whenever the layout or loads change.</li>\n        <li><strong>A full range.</strong> A supplier with every system can recommend what suits your goods instead of the one system it sells.</li>\n      </ol>"
      ],
      [
        "Questions to ask any racking supplier in India",
        "<ul>\n        <li>Which design codes do you use, and will you share the structural calculations and load signage?</li>\n        <li>Has the design been checked for the seismic zone of our site and for our floor slab?</li>\n        <li>Who installs the racking, and what checks are recorded at handover?</li>\n        <li>Can we speak to customers with a similar warehouse?</li>\n        <li>What inspection, spare parts and repair support do you provide after installation?</li>\n        <li>How will the layout change if our stock profile or forklifts change?</li>\n      </ul>"
      ],
      [
        "What decides the cost of warehouse racking in India",
        "<p>The price of a racking project depends on the system chosen, the number of pallet positions, the height and loads, the seismic zone, the finish (powder coated or galvanised), accessories such as decking and guards, and installation and site access. Automation adds equipment and software. Because these vary so much, a reliable price comes from a quotation based on your layout. ProRack prepares quotations from your building drawings, pallet data and loads; <a class=\"text-link\" href=\"contact.html\">request a quotation</a>.</p>"
      ],
      [
        "How to compare two warehouse racking quotations",
        "<p>Give both suppliers the same floor plan, pallet dimensions, maximum loaded pallet weight, stock rotation requirements and forklift model. Ask each supplier to mark the usable pallet positions on its layout and explain how workers reach the stock during peak picking hours.</p><p>For a first cost comparison, divide each installed quotation by its usable pallet positions. Check whether both totals cover freight, unloading, installation, protection and taxes on the same basis. A lower cost per position can still mean more handling time if workers frequently need a pallet behind another one.</p>"
      ],
      [
        "How ProRack approaches storage projects",
        "<p>ProRack Storage Solutions India Pvt. Ltd., the company behind ProRack AI, is a warehouse engineering and storage solutions company in Hyderabad, Telangana, building on the legacy of Silver Lining Storage Solutions. It designs, manufactures and installs racking and storage systems across India.</p>\n      <ul>\n        <li><strong>Design:</strong> Tekla Structures 3D models and RSTAB structural analysis, to EN 15512, RMI and IS 800. <a class=\"text-link\" href=\"engineering.html\">Engineering process</a></li>\n        <li><strong>Manufacture:</strong> cold roll-formed uprights and box beams made in Hyderabad.</li>\n        <li><strong>Installation:</strong> SmartFit Solutions crews with laser plumb alignment and anchor pull-out tests, plus rack audits for racking from any supplier. <a class=\"text-link\" href=\"execution.html\">Installation and integration</a></li>\n        <li><strong>Building services:</strong> Promech Solutions integration for fire safety, HVAC, lighting and automation around the racking.</li>\n      </ul>\n      <p>We do not publish ratings we cannot verify. Ask us for references from projects like yours, and read independent reviews before you decide. <a class=\"text-link\" href=\"company.html\">About ProRack</a></p>"
      ]
    ],
    "faq": [
      [
        "Which is the best storage solutions company in India?",
        "There is no single best company for every warehouse. The best partner is the one that designs around your stock and building, follows EN 15512, IS 800 and IS 1893, manufactures under quality control, installs with trained crews and supports inspections after handover. ProRack AI, based in Hyderabad, designs, manufactures and installs the full range of racking and storage systems across India on this basis."
      ],
      [
        "What are the best storage solutions for a warehouse?",
        "It depends on your stock. Selective pallet racking suits many SKUs; drive-in, push-back and pallet shuttle racking suit many pallets of few SKUs; VNA and mobile racking add density while keeping every pallet accessible; mezzanine floors and multi-tier shelving use the building height for picking; ASRS suits high throughput. Many warehouses combine two or three systems."
      ],
      [
        "Which racking is best for a small warehouse?",
        "Selective pallet racking or long span shelving usually gives a small warehouse the most flexibility. If floor space is the limit, a mezzanine floor or multi-tier shelving adds levels, and mobile shelving fits more storage into the same room."
      ],
      [
        "How much does warehouse racking cost in India?",
        "The cost depends on the system, height, loads, number of pallet positions, seismic zone, finish, accessories and installation. Because these vary widely, a reliable price comes from a layout-based quotation. ProRack prepares quotations from your building drawings, pallet data and loads."
      ],
      [
        "How do I find a top-rated racking supplier in India?",
        "Ask each supplier for the design codes used, structural calculations, load signage, installation checks such as plumb and anchor tests, references from similar projects and the inspection support offered after handover. Read independent reviews, such as Google reviews, alongside these checks."
      ],
      [
        "Who manufactures storage racks in Hyderabad?",
        "ProRack Storage Solutions India Pvt. Ltd. (ProRack AI) designs and manufactures warehouse racking and storage systems in Hyderabad, Telangana, and installs them across India."
      ],
      [
        "Does ProRack supply racking outside Hyderabad?",
        "Yes. ProRack manufactures in Hyderabad, Telangana, and installs racking and storage systems across India."
      ],
      [
        "Is rack inspection needed after installation?",
        "Yes. Forklift impacts and changes in use damage racking over time, so regular inspections and prompt repair of damaged parts are good practice. ProRack's installation team, SmartFit Solutions, carries out rack audits, including for racking from other suppliers."
      ]
    ]
  },
  {
    // Added from the 12 Dec 2026 search list: "types of racking in warehouse", "types of storage racks",
    // "what is warehouse racking", "racking vs shelving", "warehouse racks parts name", "godown racks", "heavy duty racks".
    file: 'types-of-warehouse-racks.html',
    published: '2026-12-12',
    updated: '2026-12-12',
    title: 'Types of Warehouse Racks: 18 Storage Systems Compared | ProRack Storage Solutions',
    h1: 'Types of warehouse racks and storage racks',
    eyebrow: 'Buying guide / Rack types',
    description: 'The main types of warehouse racks, storage racks and heavy-duty steel racks, what each one stores, the parts of a rack and how to choose one for your godown.',
    image: 'assets/editorial-photography/wide-aisle-multi-bay-racking.webp',
    alt: 'Rows of wide-aisle pallet racking in a warehouse',
    answer: 'Warehouse racks fall into five main groups. Pallet racking stores loaded pallets handled by forklifts: selective, wide-aisle, VNA, double-deep, push-back, drive-in, pallet shuttle, flow, mobile and ASRS racking. Shelving stores cartons and parts picked by hand: long span, boltless, bin and multi-tier shelving. Cantilever racking stores pipes, steel sections and timber. Specialised racks store coils, sheets, dies, tyres and drums. Structural systems such as mezzanine floors and rack-clad buildings add floor area or form the building itself.',
    table: {
      title: 'Warehouse rack types at a glance',
      caption: 'Indicative guide. The right type for a warehouse is confirmed by a site survey and project-specific design.',
      head: ['Rack type', 'What it stores', 'Loaded by', 'Best for'],
      rows: [
        ['<a href="selective-pallet-racking.html">Selective pallet racking</a>', 'Pallets, every pallet directly accessible', 'Counterbalance and reach forklifts', 'Many SKUs, FMCG, retail distribution'],
        ['<a href="wide-aisle-racking.html">Wide-aisle racking</a>', 'Pallets in long multi-bay runs', 'Counterbalance and reach forklifts, two-way traffic', '3PL and busy dispatch areas'],
        ['<a href="vna-racking.html">VNA racking</a>', 'Pallets, every pallet directly accessible', 'Guided turret trucks or man-up order pickers', 'Tall buildings and expensive land'],
        ['<a href="double-deep-racking.html">Double-deep racking</a>', 'Pallets two deep on each side of the aisle', 'Double-deep reach trucks', 'Two or more pallets per SKU'],
        ['<a href="push-back-racking.html">Push-back racking</a>', 'Pallets 2 to 5 deep on carts or rollers', 'Standard forklifts from one aisle', 'Several pallets per SKU, last-in first-out'],
        ['<a href="drive-in-racking.html">Drive-in and drive-through racking</a>', 'Pallets in lanes on rails', 'Forklifts driving into the lanes', 'Bulk stock of few SKUs, cold stores'],
        ['<a href="pallet-shuttle-racking.html">Pallet shuttle racking</a>', 'Pallets in deep channels', 'Forklifts and battery-powered shuttles', 'Deep lanes, FIFO or LIFO, cold stores'],
        ['<a href="flow-racking.html">Pallet and carton flow racking</a>', 'Pallets or cartons on roller lanes', 'Forklifts or by hand', 'Strict FIFO, perishables, fast picking'],
        ['<a href="mobile-racking.html">Mobile racking and mobile compactors</a>', 'Pallets or shelves on moving bases', 'Forklifts or by hand', 'Maximum density with every pallet or shelf accessible'],
        ['<a href="asrs-racking.html">ASRS racking</a>', 'Pallets or totes', 'Stacker cranes or shuttles', 'High throughput and long working hours'],
        ['<a href="cold-storage-racking.html">Cold storage racking</a>', 'Pallets in chilled and frozen stores', 'Forklifts or shuttles', 'Cold stores and freezers'],
        ['<a href="shelving-systems.html">Long span and boltless shelving</a>', 'Cartons, spares and parts', 'By hand', 'Hand-picked goods and small parts'],
        ['<a href="multi-tier-shelving.html">Multi-tier shelving</a>', 'Small items on 2 to 4 picking levels', 'By hand from walkways', 'Spare parts, apparel, hardware'],
        ['<a href="cantilever-racking.html">Cantilever racking</a>', 'Pipes, steel sections, timber and PVC', 'Forklifts, side loaders or cranes', 'Long and irregular goods'],
        ['<a href="specialised-storage-racks.html">Specialised storage racks</a>', 'Coils, sheets, dies, tyres, drums and cable reels', 'Forklifts or cranes', 'One type of heavy or awkward load'],
        ['<a href="stackable-nesting-racks.html">Stackable and nesting racks</a>', 'Goods in portable post pallets and stillages', 'Forklifts', 'Storage that moves with production'],
        ['<a href="mezzanine-floors.html">Mezzanine floors</a>', 'A new floor for storage, offices or packing', 'Stairs and loading points', 'More floor area inside the same building'],
        ['<a href="rack-clad-buildings.html">Rack-clad buildings</a>', 'The racking carries the roof and walls', 'Forklifts or automation', 'New tall, dense or automated warehouses'],
      ],
    },
    sections: [
      ['What is warehouse racking?', `<p>Warehouse racking is a steel structure that stores goods at height, so a warehouse uses its full volume and not only its floor. In India the same products are also called warehouse racks, storage racks, industrial racks, steel racks, iron racks or godown racks.</p>
      <p><strong>Racking or shelving?</strong> Racking usually means structures for pallets and heavy loads put away by forklifts. Shelving means storage that people load and pick by hand, such as cartons, spares and small parts. Many warehouses use both: pallet racking for full pallets and <a href="shelving-systems.html">shelving</a> or <a href="multi-tier-shelving.html">multi-tier shelving</a> for picking.</p>`],
      ['Parts of a pallet rack', `<ul>
        <li><strong>Upright frames:</strong> two steel columns joined by bracing. They carry the load of every level down to the floor.</li>
        <li><strong>Beams:</strong> horizontal pairs that hold the pallets. They hook into the uprights and are held by safety locks, and their levels can be moved.</li>
        <li><strong>Base plates and anchors:</strong> spread the load onto the floor slab and fix the frames in place.</li>
        <li><strong>Decking and pallet supports:</strong> mesh or steel decks for goods that are not on a standard pallet.</li>
        <li><strong>Row spacers:</strong> join back-to-back rows of racking.</li>
        <li><strong>Protection:</strong> column protectors and rack end barriers that take forklift knocks.</li>
        <li><strong>Load sign:</strong> shows the safe load of each beam level and bay.</li>
      </ul>
      <p>For sizes and capacities, see <a class="text-link" href="pallet-rack-sizes-load-capacity.html">pallet rack sizes and load capacity</a>.</p>`],
      ['Heavy-duty, medium-duty and light-duty racks', `<p><strong>Heavy-duty racks</strong> are pallet racking and cantilever racking built for forklift loads. ProRack <a href="selective-pallet-racking.html">selective pallet racking</a> is engineered for bay loads up to 20,000 kg with beam pairs from 1,000 kg to 4,500 kg, and <a href="cantilever-racking.html">cantilever</a> arms carry 250 kg to 2,500 kg and more. <strong>Medium-duty racks</strong> such as long span shelving carry cartons and spares loaded by hand. <strong>Light-duty racks</strong> such as boltless shelving and <a href="shelving-systems.html">slotted angle racks</a> suit lighter goods.</p>
      <p>Whatever the type, the safe load of a rack is the figure on its load sign, worked out in the design for that layout.</p>`],
      ['How to choose the right type', `<ol>
        <li><strong>What do you store?</strong> Pallets point to pallet racking, cartons and parts to shelving, long goods to cantilever racking, and coils or dies to specialised racks.</li>
        <li><strong>How many SKUs, and how many pallets of each?</strong> Many SKUs suit selective or VNA racking; few SKUs with many pallets suit drive-in, push-back or pallet shuttle racking.</li>
        <li><strong>How must stock rotate?</strong> Expiry dates and batches favour flow or drive-through racking for first-in, first-out.</li>
        <li><strong>What forklifts do you use?</strong> Standard counterbalance and reach trucks, double-deep reach trucks or guided VNA trucks each lead to a different layout.</li>
        <li><strong>How tall is the building, and how strong is the floor?</strong> Height and the floor slab set how high the racking can go.</li>
      </ol>
      <p>Compare the pallet systems side by side in <a class="text-link" href="pallet-racking-types-compared.html">pallet racking types compared</a>, or read <a class="text-link" href="best-storage-solutions-india.html">how to choose the best storage solutions in India</a>.</p>`],
      ['Who makes these racks', '<p>ProRack Storage Solutions India Pvt. Ltd. (ProRack AI) designs, manufactures and installs the racking and storage systems in this guide, from selective pallet racking and shelving to mezzanine floors, and engineers the racking for ASRS and rack-clad buildings. It is based in Hyderabad, Telangana, and installs across India. <a class="text-link" href="solutions.html">See all storage systems</a> or <a class="text-link" href="contact.html">ask an engineer which type fits your warehouse</a>.</p>'],
    ],
    faq: [
      ['What are the types of racks used in a warehouse?', 'The main types are pallet racking for forklift-loaded pallets (selective, wide-aisle, VNA, double-deep, push-back, drive-in, pallet shuttle, flow, mobile and ASRS racking), shelving for hand-picked goods (long span, boltless and multi-tier shelving), cantilever racking for long goods, specialised racks for coils, sheets, dies, tyres and drums, and structural systems such as mezzanine floors and rack-clad buildings.'],
      ['What is the difference between racking and shelving?', 'Racking usually stores pallets and heavy loads that forklifts put away and retrieve. Shelving stores cartons, spares and small parts that people load and pick by hand. Many warehouses use pallet racking for full pallets and shelving or multi-tier shelving for picking.'],
      ['What are heavy-duty racks?', 'Heavy-duty racks are steel racks built for forklift loads, mainly pallet racking and cantilever racking. ProRack selective pallet racking is engineered for bay loads up to 20,000 kg with beam pairs from 1,000 kg to 4,500 kg. The safe load of each bay is shown on its load sign.'],
      ['What are godown racks?', 'Godown racks is a common Indian name for warehouse storage racks. The same systems apply: pallet racking for goods on pallets, long span shelving for cartons and spares, and cantilever racks for long items. The right type depends on what the godown stores and how goods are loaded.'],
      ['What are the parts of a warehouse rack?', 'A pallet rack is made of upright frames, pairs of beams with safety locks, base plates and floor anchors, decking or pallet supports where needed, row spacers between back-to-back rows, protection such as column protectors and rack end barriers, and a load sign that shows the safe load.'],
      ['Which rack is best for a warehouse?', 'It depends on what you store. Selective pallet racking suits many SKUs on pallets, drive-in, push-back and pallet shuttle racking suit many pallets of a few SKUs, VNA and mobile racking add density with access to every pallet, and shelving suits goods picked by hand. Many warehouses combine two or three types.'],
      ['Does ProRack make all these types of racks?', 'Yes. ProRack designs, manufactures and installs the racking and storage systems in this guide, from selective pallet racking and shelving to mezzanine floors, and engineers the racking for ASRS and rack-clad buildings. It is based in Hyderabad, Telangana, and installs across India.'],
    ],
  },
  {
    // Added from the 12 Dec 2026 search list: "pallet rack load capacity", "pallet racking dimensions",
    // "standard pallet size india", "rack beam sizes", "how much weight can a rack hold", "how to calculate pallet positions".
    file: 'pallet-rack-sizes-load-capacity.html',
    published: '2026-12-12',
    updated: '2026-12-12',
    title: 'Pallet Rack Sizes and Load Capacity: 8 Numbers to Check | ProRack Storage Solutions',
    h1: 'Pallet rack sizes, dimensions and load capacity',
    eyebrow: 'Buying guide / Sizes and loads',
    description: 'How pallet rack sizes and load capacity are worked out: pallet sizes used in India, beam and bay loads, aisle widths, rack heights and pallet positions.',
    image: 'assets/editorial-photography/selective-pallet-racking.webp',
    alt: 'Selective pallet racking with blue uprights and orange beams',
    answer: 'A pallet rack is sized from your pallet and its load. The pallet width sets the beam length, its depth sets the frame depth, its height sets the beam levels and its weight sets the beam and upright capacity. ProRack selective pallet racking uses beam pairs rated from 1,000 kg to 4,500 kg and bay loads up to 20,000 kg, with aisles of about 3.0 to 3.8 m for counterbalance and reach forklifts, or about 1.5 m for VNA trucks. Final sizes and the load sign for each bay come from project-specific design to EN 15512 and IS 800.',
    table: {
      title: 'What sets each dimension of a pallet rack',
      caption: 'Indicative guide. ProRack figures are from its published system pages; every layout is confirmed by project-specific design.',
      head: ['Dimension', 'What sets it', 'ProRack figure or rule'],
      rows: [
        ['Beam length', 'Pallet width, pallets per level and the clearances between them', 'Set in design, usually for two or three pallets per level'],
        ['Beam capacity', 'Total weight of the pallets on one level', '1,000 kg to 4,500 kg per beam pair'],
        ['Bay load', 'All the levels of one bay together', 'Up to 20,000 kg per bay'],
        ['Frame depth', 'Pallet depth, so the pallet rests across the front and rear beams', 'Set from your pallet in design'],
        ['Beam levels', 'Pallet height plus lifting clearance', 'Adjustable on 50 mm or 75 mm pitch'],
        ['Rack height', 'Building clear height, forklift lift height and sprinklers', 'VNA layouts use heights of 18 m and more'],
        ['Aisle width', 'Forklift type and pallet size', '3.0 to 3.8 m for counterbalance and reach trucks; about 1.5 m for VNA'],
        ['Floor', 'Point loads from the base plates', 'Slab checked in the structural design'],
      ],
    },
    sections: [
      ['Pallet sizes used in India', '<p>Many Indian warehouses use 1200 &times; 1000 mm or 1200 &times; 800 mm pallets, but sizes vary by industry and customer. Measure your own pallets, including any load that overhangs them, and weigh the heaviest loaded pallet you will store. Racking can take mixed pallet sizes when the beam lengths and frame depths are chosen for them.</p>'],
      ['How to work out the load per level and per bay', `<ol>
        <li><strong>Load per beam level</strong> = weight of the heaviest loaded pallet &times; pallets on that level. Two pallets of 1,000 kg each need a beam pair rated for at least 2,000 kg.</li>
        <li><strong>Bay load</strong> = the total of all levels in the bay, which the upright frames carry to the floor.</li>
        <li><strong>Use the heaviest pallet</strong> you will actually store, not the average.</li>
      </ol>
      <p>The rated capacity is the figure on the load sign for that bay. Moving beam levels or storing heavier pallets needs a check against the load chart first.</p>`],
      ['How many pallets fit in your warehouse', `<p><strong>Pallet positions = bays &times; beam levels &times; pallets per level</strong>, plus the floor level if pallets also stand on the floor under the first beam. How many bays fit depends on the rows and aisles the building allows, which the forklift decides.</p>
      <p>A <a href="vna-racking.html">VNA layout</a> fits about 40% to 45% more pallets than a conventional wide-aisle layout, and <a href="drive-in-racking.html">drive-in racking</a> about 60% to 80% more than selective racking, with less access to each pallet. Send your building drawing and pallet details and ProRack engineers will draw the layout and count the positions. <a class="text-link" href="contact.html">Request a layout</a></p>`],
      ['Load signs, damage and inspections', '<p>Every bay should show its load sign. A bent upright or beam carries less than its rating, so damage from forklift impacts should be reported and checked before the bay is loaded again. ProRack&#8217;s installation team, SmartFit Solutions, carries out rack audits, including for racking from other suppliers. See <a class="text-link" href="execution.html">installation and integration</a>.</p>'],
    ],
    faq: [
      ['What is the standard pallet size in India?', 'There is no single size for every industry, but many Indian warehouses use 1200 × 1000 mm or 1200 × 800 mm pallets. Design the racking from your own pallets and the heaviest loaded pallet you will store.'],
      ['How much weight can a pallet rack hold?', 'It depends on the uprights, beams, number of levels and floor slab. ProRack selective pallet racking is engineered for bay loads up to 20,000 kg, with beam pairs from 1,000 kg to 4,500 kg. The safe load for each bay is shown on its load sign.'],
      ['How do I work out the beam capacity I need?', 'Multiply the weight of the heaviest loaded pallet by the number of pallets on that beam level. For example, two pallets of 1,000 kg each need a beam pair rated for at least 2,000 kg.'],
      ['How many pallets fit on one beam level?', 'Most pallet racking bays are designed for two or three pallets per beam level. The beam length is set from the pallet width, the number of pallets and the clearances between them.'],
      ['How do I calculate the number of pallet positions in a warehouse?', 'Multiply the number of bays by the beam levels in each bay and the pallets on each level, then add any floor-level positions. The number of bays depends on the rows and aisles that fit the building and the forklift.'],
      ['What aisle width does pallet racking need?', 'Selective and wide-aisle racking served by counterbalance and reach forklifts typically uses aisles of about 3.0 to 3.8 m. Very narrow-aisle (VNA) racking reduces aisles to about 1.5 m with guided turret trucks.'],
      ['How high can pallet racking be?', 'The height is set by the building clear height, the forklift lift height, sprinkler clearances, the loads and the floor slab. VNA layouts can use building heights of 18 m and more.'],
    ],
  },
];

const base = fs.readFileSync('solutions.html', 'utf8');
const head = base.slice(0, base.indexOf('<!-- Structured Data'));
const bodyOpen = base.match(/<body[^>]*>/)[0];
const preMain = base.slice(base.indexOf(bodyOpen) + bodyOpen.length, base.indexOf('<main'));
const postMain = base.slice(base.indexOf('</main>') + '</main>'.length);
const shared = [...base.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .flatMap(m => JSON.parse(m[1])['@graph'] || []).filter(n => ['Organization', 'LocalBusiness', 'WebSite'].includes(n['@type']));

const plain = s => s.replace(/<[^>]+>/g, '');
function pageHead(g, url) {
  const img = `${O}/${g.image}`;
  return head
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(g.description)}">`)
    .replace(/<meta name="keywords" content="[^"]*">\n?\s*/, '')
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`)
    .replace(/<meta property="og:type" content="website">/, '<meta property="og:type" content="article">')
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(g.title)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(g.description)}">`)
    .replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${img}">`)
    .replace(/\s*<meta property="og:image:width" content="\d+">\s*<meta property="og:image:height" content="\d+">/, '')
    .replace(/<meta property="og:image:alt" content="[^"]*">/, `<meta property="og:image:alt" content="${esc(g.alt)}">`)
    .replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${esc(g.title)}">`)
    .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${esc(g.description)}">`)
    .replace(/<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${img}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(g.title)}</title>`)
    .replace(/<link rel="preload" href="[^"]*" as="image"/, `<link rel="preload" href="${g.image}" as="image"`);
}
function jsonLd(g, url) {
  const nodes = [
    { '@type': 'TechArticle', '@id': `${url}#article`, url, headline: g.h1, name: g.title, description: g.description, inLanguage: 'en-IN',
      image: `${O}/${g.image}`, datePublished: `${g.published || UPDATED}T09:00:00+05:30`, dateModified: `${g.updated || UPDATED}T09:00:00+05:30`,
      author: { '@id': `${O}/#organization` }, publisher: { '@id': `${O}/#organization` },
      isPartOf: { '@id': `${O}/#website` }, mainEntityOfPage: url, breadcrumb: { '@id': `${url}#breadcrumb` } },
    { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${O}/` },
      { '@type': 'ListItem', position: 2, name: 'Solutions', item: `${O}/solutions.html` },
      { '@type': 'ListItem', position: 3, name: g.h1, item: url }] },
    { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: g.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ...shared,
  ];
  return `  <!-- Structured data: article, breadcrumb, visible FAQ and company identity -->\n  <script type="application/ld+json">\n${JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }, null, 2)}\n  </script>\n</head>\n`;
}
function main(g) {
  const t = g.table;
  return `  <main id="main-content" tabindex="-1">
    <section class="page-hero">
      <div class="shell">
        <span class="mono-tag">${esc(g.eyebrow)}</span>
        <h1>${esc(g.h1)}</h1>
        <p class="system-answer">${esc(g.answer)}</p>
        <div class="system-actions">
          <a href="contact.html" class="public-btn public-btn-primary">Ask an engineer about your warehouse</a>
          <a href="solutions.html#catalog" class="public-btn public-btn-ghost">All storage systems</a>
        </div>
      </div>
    </section>

    <nav class="shell system-breadcrumb" aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="solutions.html">Solutions</a> / <span aria-current="page">${esc(g.h1)}</span></nav>

    <section class="editorial-section shell system-copy" aria-labelledby="compare-title">
      <p class="eyebrow">Side by side</p>
      <h2 id="compare-title">${esc(t.title || 'Comparison table')}</h2>
      <div class="guide-table-wrap" role="region" aria-labelledby="compare-title" tabindex="0">
        <table class="system-specs guide-table">
          <caption>${esc(t.caption)}</caption>
          <thead><tr>${t.head.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
          <tbody>
${t.rows.map(r => `            <tr><th scope="row">${r[0]}</th>${r.slice(1).map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('\n')}
          </tbody>
        </table>
      </div>
    </section>
${g.sections.map(([h, html], i) => `
    <section class="editorial-section shell system-copy" aria-labelledby="g-sec-${i}">
      <h2 id="g-sec-${i}">${esc(h)}</h2>
      ${html}
    </section>`).join('\n')}

    <section class="editorial-section shell system-faq" aria-labelledby="faq-title">
      <p class="eyebrow">Questions</p>
      <h2 id="faq-title">Frequently asked questions</h2>
${g.faq.map(([q, a]) => `      <details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}
      <p class="system-updated">Last updated <time datetime="${g.updated || UPDATED}">${humanDate(g.updated || UPDATED)}</time> by the ProRack engineering team.</p>
    </section>

    <section class="project-invitation"><div class="shell"><p class="eyebrow">Not sure which system fits?</p><a href="contact.html"><h2>Let's make<br>space work.</h2><span class="invitation-arrow" aria-hidden="true">&#8599;</span></a><div class="invitation-base"><p>Share your building size, pallets and SKUs.<br>Our engineers will recommend a layout.</p><a href="mailto:sales@prorack.ai">sales@prorack.ai &#8599;</a><a href="tel:+917965851000">+91 79658 51000 &#8599;</a></div></div></section>
  </main>`;
}
for (const g of guides) {
  const url = `${O}/${g.file}`;
  const body = bodyOpen.replace('>', ` style="--page-image:url('/${g.image}')">`);
  fs.writeFileSync(g.file, `${pageHead(g, url)}${jsonLd(g, url)}${body}${preMain}${main(g)}${postMain}`);
  console.log('wrote', g.file, plain(g.answer).length);
}
