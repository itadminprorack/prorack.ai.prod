// Generates one dedicated, crawlable page per storage system from the data below,
// reusing the header, footer and company identity of solutions.html.
// Run: node scripts/generate-system-pages.mjs  (then npm run check / npm run build)
// Specs come from the published catalog; anything project-specific is labelled indicative.
import fs from 'node:fs';

const O = 'https://prorack.ai';
const UPDATED = '2026-11-23'; // default; a page with its own `updated` date overrides it
const humanDate = d => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
// Lower-case words but keep acronyms such as VNA.
const lower = s => s.replace(/\b([A-Z])([a-z])/g, (_, a, b) => a.toLowerCase() + b);
const esc = s => s.replace(/&(?!amp;|lt;|gt;|quot;|#)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const systems = [
  {
    file: 'selective-pallet-racking.html', id: 'selective', num: '01', tag: '100% selectivity',
    official: {"line":"Maximum accessibility for diverse inventory.","text":"An ideal solution for warehouses with a wide range of fast-moving SKUs, providing direct access to individual pallets while allowing flexible configuration.","benefits":["100% SKU accessibility","Easy stock rotation","Adjustable beam levels","Easy to reconfigure or relocate","Good storage density"],"bestFor":["High throughput","Multiple SKUs","Flexible storage requirements"]},
    name: 'Selective Pallet Racking',
    aka: "selective racking, adjustable pallet racking (APR), pallet racks, heavy-duty pallet racking, warehouse racks, industrial storage racks",
    updated: '2026-12-12',
    title: 'Selective Pallet Racking Manufacturer, Hyderabad | ProRack Storage Solutions',
    description: 'Selective pallet racking designed and manufactured in Hyderabad: bay loads up to 20,000 kg, beam pairs 1,000 to 4,500 kg, installed across India.',
    image: 'assets/editorial-photography/selective-pallet-racking.webp',
    alt: 'Selective pallet racking warehouse system with blue uprights and orange beams',
    answer: 'Selective pallet racking is single-deep racking in which every pallet sits on a pair of beams and can be reached directly by a forklift. ProRack designs and manufactures selective racking in Hyderabad for bay loads up to 20,000 kg and installs it across India.',
    specs: [['Bay load', 'Up to 20,000 kg'], ['Beam capacity', '1,000 kg to 4,500 kg per pair'], ['Pallet access', '100% of pallets directly accessible'], ['Beam adjustment', 'Repositionable on 50 mm or 75 mm pitch'], ['Handling equipment', 'Counterbalance and reach forklifts'], ['Best for', 'High SKU variety, FMCG, retail distribution, cold stores']],
    how: ['Upright frames are connected by pairs of horizontal beams, and each pallet rests across one beam pair. Because every pallet faces an aisle, any pallet can be put away or retrieved without moving another one.', 'Beam levels can be moved as the inventory profile changes, and the system can be extended bay by bay. Safety accessories such as column protectors, rack end barriers and mesh decking are specified with the layout.'],
    choose: ['You store many different SKUs and need access to every pallet', 'Stock rotation is mixed or changes often', 'You use standard counterbalance or reach forklifts', 'You expect the layout to change as the business grows'],
    alternatives: [['vna-racking.html', 'Very narrow-aisle racking', 'when land is expensive and you need more pallet positions on the same footprint'], ['drive-in-racking.html', 'Drive-in racking', 'when you hold large quantities of a few SKUs'], ['flow-racking.html', 'Pallet flow racking', 'when strict first-in, first-out rotation is required'], ["double-deep-racking.html","Double-deep racking","when you hold two or more pallets of most SKUs"]],
    faq: [
      ['What is the load capacity of selective pallet racking?', 'ProRack selective pallet racking is engineered for bay loads up to 20,000 kg, with beam pair capacities from 1,000 kg to 4,500 kg. The final capacity depends on the upright section, beam length, number of levels and floor slab, and is confirmed by project-specific design to EN 15512 and IS 800.'],
      ['How wide should the aisles be for selective pallet racking?', 'Aisle width is set by the forklift. Selective racking served by counterbalance and reach forklifts typically uses aisles of about 3.0 m to 3.8 m. If floor space is the constraint, very narrow-aisle racking can reduce aisles to about 1.5 m with turret trucks.'],
      ['Can selective pallet racking be reconfigured later?', 'Yes. Beam levels can be repositioned on standard 50 mm or 75 mm pitch increments and bays can be added. Any change to beam levels or loads should be checked against the load chart before use.'],
      ['What is the price of pallet racking in India?', 'The price depends on the number of pallet positions, the height, beam and bay loads, the finish, accessories such as decking and column protectors, and installation. Comparing quotations by cost per usable pallet position is more useful than comparing totals. ProRack prepares quotations from your building drawings, pallet data and loads.'],
    ],
  },
  {
    file: 'wide-aisle-racking.html', id: 'wide-aisle', num: '02', tag: 'Multi-bay storage',
    name: 'Wide-Aisle Multi-Bay Racking',
    aka: "conventional pallet racking, standard aisle pallet racking, wide aisle racks",
    updated: '2026-12-12',
    title: 'Wide-Aisle Pallet Racks Manufacturer, Hyderabad | ProRack Storage Solutions',
    description: 'Wide-aisle multi-bay pallet racking for high-throughput warehouses: 3.0 to 3.8 m aisles for counterbalance and reach forklifts. Made in Hyderabad.',
    image: 'assets/editorial-photography/wide-aisle-multi-bay-racking.webp',
    alt: 'Wide-aisle multi-bay pallet racking with forklift operating safely',
    answer: 'Wide-aisle multi-bay racking is pallet racking laid out with aisles of about 3.0 m to 3.8 m so that standard counterbalance and reach forklifts can work and pass each other. ProRack manufactures it in Hyderabad for 3PL, distribution and general warehouses across India.',
    specs: [['Aisle width', '3.0 m to 3.8 m'], ['Handling equipment', 'Standard counterbalance and reach forklifts'], ['Traffic', 'Two-way forklift movement and buffer staging'], ['Configuration', 'Multi-bay runs, single or back-to-back'], ['Best for', '3PL fulfilment centres, general warehousing, heavy machinery spares']],
    how: ['Long runs of pallet racking are arranged in multi-bay rows with aisles wide enough for forklifts to turn, pass and stage pallets. Several trucks can work at the same time, which suits high put-away and dispatch volumes.', 'Because no specialised trucks are needed, a wide-aisle layout works with an existing forklift fleet and is simple to operate and expand.'],
    choose: ['Several forklifts work in the same area at peak times', 'You want to use your existing counterbalance or reach trucks', 'Fast put-away and dispatch matter more than maximum density', 'You need staging space next to the racking'],
    alternatives: [['vna-racking.html', 'Very narrow-aisle racking', 'when you need more pallet positions on the same footprint'], ['selective-pallet-racking.html', 'Selective pallet racking', 'for the beam, upright and load details behind each bay'], ['drive-in-racking.html', 'Drive-in racking', 'for bulk storage of a few SKUs'], ["double-deep-racking.html","Double-deep racking","to add pallet positions while keeping reach trucks"]],
    faq: [
      ['What is the difference between wide-aisle and very narrow-aisle racking?', 'Wide-aisle racking uses aisles of about 3.0 m to 3.8 m and standard counterbalance or reach forklifts. Very narrow-aisle racking reduces aisles to about 1.5 m and uses guided turret trucks or order pickers, giving higher storage density but requiring specialised equipment and a very flat floor.'],
      ['Which forklifts can work in a wide-aisle racking layout?', 'Standard counterbalance forklifts and reach trucks. The exact aisle width is set by the truck model, load size and turning radius during layout design.'],
      ['Who is wide-aisle racking best suited for?', 'It suits 3PL fulfilment centres, general warehousing and heavy machinery spares, where many forklift movements happen at the same time and throughput matters more than maximum density.'],
    ],
  },
  {
    file: 'vna-racking.html', id: 'vna', num: '03', tag: 'High-density VNA',
    official: {"line":"More storage in less floor space.","text":"VNA systems use narrow aisles to maximise storage capacity while maintaining access to individual SKUs.","benefits":["High storage density","100% SKU accessibility","Better utilisation of vertical space","Scalable configuration","Suitable for demanding loads"]},
    name: 'Very Narrow-Aisle (VNA) Racking',
    aka: "narrow aisle racking, guided aisle pallet racking, VNA racks, high-bay narrow aisle racking",
    updated: '2026-12-12',
    title: 'VNA Very Narrow Aisle Racking Manufacturer, Hyderabad | ProRack Storage Solutions',
    description: 'Very narrow-aisle (VNA) racking with aisles down to 1.5 m and heights of 18 m and more, for 40% to 45% higher storage density. Made in Hyderabad.',
    image: 'assets/editorial-photography/narrow-aisle-multi-bay-racking.webp',
    alt: 'Very narrow aisle VNA pallet racking reaching warehouse ceiling',
    answer: 'Very narrow-aisle (VNA) racking is pallet racking with aisles as narrow as about 1.5 m, served by guided turret trucks or man-up order pickers. It can reach building heights of 18 m and more and gives about 40% to 45% higher storage density than a conventional layout.',
    specs: [['Aisle width', 'Down to about 1.5 m'], ['Building height', 'Up to 18 m and more'], ['Storage density', '40% to 45% higher than a conventional layout'], ['Handling equipment', 'Turret trucks or man-up order pickers'], ['Guidance', 'Wire guidance or mechanical floor rails'], ['Best for', 'High land-cost regions, pharmaceutical, e-commerce hubs']],
    how: ['Aisles are reduced to little more than the width of the pallet, and specialised turret trucks lift and turn the load inside the aisle. The trucks are guided by a wire in the floor or by rails, so they run safely close to the racking.', 'Because VNA trucks reach great heights in a narrow aisle, the floor slab must be very flat and the racking, truck and building are designed together.'],
    choose: ['Land or building space is expensive', 'The building is tall and you want to use its full height', 'You need access to every pallet as well as high density', 'You are prepared to invest in guided VNA trucks'],
    alternatives: [['wide-aisle-racking.html', 'Wide-aisle racking', 'if you want to keep standard forklifts'], ['drive-in-racking.html', 'Drive-in racking', 'if you store large quantities of a few SKUs'], ['mezzanine-floors.html', 'Mezzanine floors', 'to add floor area for picking or offices'], ["asrs-racking.html","ASRS racking","for automated high-bay storage"]],
    faq: [
      ['What does VNA mean in racking?', 'VNA stands for very narrow aisle. VNA racking is pallet racking with aisles of about 1.5 m, served by guided turret trucks or man-up order pickers instead of standard forklifts.'],
      ['How narrow can the aisles be in VNA racking?', 'VNA aisles can be reduced to about 1.5 m. The exact width depends on the pallet size, the VNA truck model and the guidance system, and is fixed during layout design.'],
      ['What floor is needed for VNA racking?', 'VNA trucks lift loads to great heights in narrow aisles, so the floor slab must be very flat and level along the truck wheel tracks. Floor flatness, slab capacity and guidance installation are checked as part of the design.'],
      ['How much more storage does VNA racking provide?', 'VNA layouts typically give about 40% to 45% higher storage density than conventional wide-aisle racking on the same footprint, while keeping direct access to every pallet.'],
    ],
  },
  {
    file: 'drive-in-racking.html', id: 'drive-in', num: '04', tag: 'Compact block storage',
    official: {"line":"High-density storage for high-volume inventory.","text":"Designed around the accumulation principle, drive-in racking is suited to storing large volumes of fewer SKUs while making efficient use of available space."},
    name: 'Drive-In / Drive-Through Racking',
    aka: "drive in racks, drive-thru racking, block storage racking, high-density pallet racking",
    updated: '2026-12-12',
    title: 'Drive-In and Drive-Through Racking Manufacturer | ProRack Storage Solutions',
    description: 'Drive-in and drive-through racking for dense block storage: 60% to 80% more pallets than selective racking, for cold stores and bulk stock. Made in Hyderabad.',
    image: 'assets/editorial-photography/drive-in-drive-through-racking.webp',
    alt: 'Drive-in pallet racking system with forklift in storage lane',
    answer: 'Drive-in racking removes the aisles between rack rows so forklifts drive into the racking and place pallets on rails, one behind another. Drive-in works last-in, first-out; drive-through is open at both ends and works first-in, first-out. It stores about 60% to 80% more pallets than selective racking.',
    specs: [['Storage density', '60% to 80% higher than selective racking'], ['Stock rotation', 'LIFO (drive-in) or FIFO (drive-through)'], ['Guidance', 'Floor guidance channels and heavy-duty upright guards'], ['Pallet access', 'Lane by lane, not every pallet'], ['Best for', 'Cold storage, seasonal goods, bulk homogeneous stock']],
    how: ['Instead of beams, pallets rest on continuous rails on each side of a lane. The forklift drives into the lane and places pallets from the back to the front, so a single lane holds many pallets of the same product.', 'In drive-in racking the lane is entered from one side only, so the last pallet in is the first out. Drive-through racking is open at both ends, so pallets are loaded on one side and picked from the other.'],
    choose: ['You hold large quantities of relatively few SKUs', 'Space is expensive, as in cold stores', 'Products are not time-critical, or FIFO is handled with drive-through', 'Pallets are of consistent size and quality'],
    alternatives: [['selective-pallet-racking.html', 'Selective pallet racking', 'when you need access to every pallet'], ['flow-racking.html', 'Pallet flow racking', 'for strict FIFO with dense storage'], ['vna-racking.html', 'VNA racking', 'for density with full selectivity'], ["pallet-shuttle-racking.html","Pallet shuttle racking","for deep lanes without driving into the racking"]],
    faq: [
      ['What is the difference between drive-in and drive-through racking?', 'Drive-in racking is entered from one side only, so it works last-in, first-out. Drive-through racking is open at both ends, so pallets are loaded from one side and retrieved from the other on a first-in, first-out basis.'],
      ['Is drive-in racking suitable for cold storage?', 'Yes. Cold stores are expensive to build and run per cubic metre, and drive-in racking stores about 60% to 80% more pallets than selective racking in the same space, which makes it a common choice for frozen and chilled goods.'],
      ['What are the limitations of drive-in racking?', 'Only the pallet at the front of each lane is accessible, so it suits few SKUs with many pallets each. Forklift drivers work inside the racking, so guidance channels, upright guards and operator training are important.'],
    ],
  },
  {
    file: 'multi-tier-shelving.html', id: 'multi-tier', num: '05', tag: 'Multi-level picking',
    official: {"line":"Create multiple storage levels and make better use of warehouse height.","text":"A multi-tier mezzanine multiplies usable storage space by creating multiple levels within the same building."},
    codes: "IS 800 and IS 1893 seismic checks", codesShort: "IS 800",
    name: 'Multi-Tier Shelving',
    aka: "multi-tier racking, multi-level shelving, two-tier shelving, multi-tier mezzanine, shelving-supported mezzanine",
    title: 'Multi-Tier Shelving Manufacturer, Hyderabad | ProRack Storage Solutions',
    updated: '2026-12-12',
    description: 'Multi-tier shelving (a shelving-supported, multi-tier mezzanine) with 2 to 4 picking levels, walkways, stairs and handrails. Made in Hyderabad.',
    image: 'assets/editorial-photography/multi-tier-shelving.webp',
    alt: 'Multi-tier shelving structure with walkways and stairs for manual picking',
    answer: 'Multi-tier shelving is a shelving structure built on two to four levels, with walkways, stairs and safety gates between them, so that staff can hand-pick small items from the full height of the building. ProRack designs and manufactures multi-tier shelving in Hyderabad.',
    specs: [['Picking levels', '2 to 4 tiers'], ['Walkways', 'Steel mesh or timber decking'], ['Access', 'Stairs, safety gates and carton chutes'], ['Safety', 'Toe boards, handrails, fire sprinkler integration'], ['Best for', 'Automotive spare parts, apparel, hardware, electrical items']],
    how: ['The shelving uprights carry the walkways of the upper levels, so one structure provides both storage and access floors. Pickers walk the aisles on each level and send goods down through chutes or lifts.', 'Stairs, gates, handrails and toe boards are designed in from the start, and sprinkler integration is coordinated with the fire design for the building.'],
    choose: ['You pick small items or cartons by hand', 'You have many SKUs with low quantities each', 'The building has height you are not using', 'You want storage and access in one structure'],
    alternatives: [['mezzanine-floors.html', 'Mezzanine floors', 'when you need an open floor for offices, assembly or packing'], ['flow-racking.html', 'Carton flow racking', 'for fast FIFO picking faces'], ['selective-pallet-racking.html', 'Selective pallet racking', 'for full pallets'], ["shelving-systems.html","Long span and boltless shelving","for single-level hand-picked storage"]],
    faq: [
      ['What is the difference between multi-tier shelving and a mezzanine floor?', 'In multi-tier shelving the shelving itself supports the upper walkways, so the structure is designed around picking aisles. A mezzanine floor is an independent structural floor that creates open space which can be used for storage, offices or assembly.'],
      ['Is multi-tier shelving the same as a multi-tier mezzanine?', 'Usually, yes. A multi-tier mezzanine, or shelving-supported mezzanine, is multi-tier shelving where the shelving uprights carry the walkways of the upper levels. If the upper level needs an open floor for offices, packing or heavy storage, a free-standing mezzanine floor is the better choice.'],
      ['How many levels can multi-tier shelving have?', 'ProRack multi-tier shelving is typically built with 2 to 4 picking levels. The number of levels depends on the building height, loads, access and fire safety requirements.'],
      ['How is fire safety handled in multi-tier shelving?', 'Walkway decking, handrails, toe boards and stairs are designed in, and sprinkler integration is coordinated with the building fire design. Local fire regulations should be confirmed early in the project.'],
    ],
  },
  {
    file: 'cantilever-racking.html', id: 'cantilever', num: '06', tag: 'Long goods and pipes',
    official: {"line":"Designed for long, bulky and irregularly shaped goods.","text":"Cantilever racking stores goods such as pipes, tubes, sheets and boards."},
    codes: "IS 800 and IS 1893 seismic checks", codesShort: "IS 800",
    name: 'Cantilever Racking',
    aka: "cantilever racks, pipe racks, long goods racking, steel section and timber racks",
    updated: '2026-12-12',
    title: 'Heavy-Duty Cantilever Racks Manufacturer, Hyderabad | ProRack Storage Solutions',
    description: 'Heavy-duty cantilever racking for pipes, steel sections, timber and PVC: arm capacities from 250 kg to 2,500 kg and more. Made in Hyderabad, India.',
    image: 'assets/editorial-photography/cantilever-racking.webp',
    alt: 'Cantilever racking holding long steel pipes and profiles',
    answer: 'Cantilever racking stores long and irregular goods such as pipes, steel sections, timber and PVC on arms that project from vertical columns, with no front uprights in the way. ProRack cantilever arms are designed for 250 kg to 2,500 kg and more per arm.',
    specs: [['Arm capacity', '250 kg to 2,500 kg and more per arm'], ['Configuration', 'Single-sided against a wall or double-sided in the centre'], ['Access', 'Open front with no front uprights'], ['Best for', 'Steel pipes, extruded aluminium, timber, PVC conduit, coils']],
    how: ['Vertical columns stand on bases, and arms project from the columns to carry the load. With no front uprights, long items can be loaded from the side by forklift, side loader or crane.', 'Arm length, arm capacity and column spacing are chosen from the longest, heaviest and most flexible item stored, so loads rest on enough arms not to sag.'],
    choose: ['You store pipes, bars, sections, sheets or timber', 'Items are longer than a standard pallet bay', 'You need to load with side loaders or cranes', 'Item lengths vary'],
    alternatives: [['selective-pallet-racking.html', 'Selective pallet racking', 'for palletised goods'], ['mezzanine-floors.html', 'Mezzanine floors', 'to add floor area above storage'], ['wide-aisle-racking.html', 'Wide-aisle racking', 'for mixed pallet storage'], ["specialised-storage-racks.html","Specialised storage racks","for coils, sheets, dies, drums and tyres"]],
    faq: [
      ['What can be stored on cantilever racking?', 'Cantilever racking is designed for long, bulky and irregular items such as steel pipes, extruded aluminium, timber, PVC conduit, sheets and coils that do not fit a standard pallet bay.'],
      ['How much weight can a cantilever arm hold?', 'ProRack cantilever arms are designed for 250 kg to 2,500 kg and more per arm. The final rating depends on arm length, column section and how the load is spread, and is confirmed by project-specific design.'],
      ['Should cantilever racking be single-sided or double-sided?', 'Single-sided cantilever racking stands against a wall and is loaded from one side. Double-sided racking stands in the middle of the floor and is loaded from both sides, giving more capacity per column.'],
    ],
  },
  {
    file: 'flow-racking.html', id: 'flow-rack', num: '07', tag: 'FIFO dynamic flow',
    official: {"line":"Gravity-based storage for efficient picking and FIFO operations.","text":"Carton and bin flow racking is part of the ProRack shelving and picking range, and pallet flow racking applies the same gravity principle to full pallets."},
    name: 'Pallet, Carton and Bin Flow Racking',
    aka: "bin flow racking, gravity flow racking, FIFO racking, pallet live storage, carton live storage, roller racking",
    updated: '2026-12-12',
    title: 'Pallet, Carton and Bin Flow Racking (FIFO) | ProRack Storage Solutions',
    description: 'Gravity pallet and carton flow racking for strict first-in, first-out stock rotation, with brake rollers and end stops. Designed and made in Hyderabad.',
    image: 'assets/editorial-photography/pallet-carton-flow-racking.webp',
    alt: 'Gravity flow racking with roller lanes for FIFO stock rotation',
    answer: 'Flow racking uses gently inclined roller lanes so that pallets or cartons loaded at the back move by gravity to the picking face at the front. It gives strict first-in, first-out stock rotation and separates replenishment from picking.',
    specs: [['Stock rotation', 'Strict first-in, first-out (FIFO)'], ['Movement', 'Gravity-fed roller lanes'], ['Safety', 'Speed-controller brake rollers and end-stop separators'], ['Types', 'Pallet flow and carton flow'], ['Best for', 'Perishable goods, pharmaceutical expiry batches, high-speed picking']],
    how: ['Each lane is a slightly inclined bed of rollers. Pallets or cartons are loaded at the upper end and roll forward until they reach the front, where they are picked. When one is removed, the next moves forward.', 'Brake rollers control the speed of loaded pallets, and separators at the picking end take the pressure of the lane off the front pallet so it can be lifted safely.'],
    choose: ['Products have expiry dates or batches', 'You need strict FIFO without extra handling', 'You want to separate loading from picking', 'Picking speed is critical'],
    alternatives: [['drive-in-racking.html', 'Drive-through racking', 'for dense FIFO block storage at lower cost'], ['multi-tier-shelving.html', 'Multi-tier shelving', 'for manual picking of small items'], ['selective-pallet-racking.html', 'Selective pallet racking', 'when every pallet must be accessible'], ["push-back-racking.html","Push-back racking","for dense LIFO lanes loaded from one aisle"]],
    faq: [
      ['How does pallet flow racking work?', 'Pallets are loaded at the back of an inclined roller lane and move forward by gravity to the picking face. Brake rollers control the speed and separators at the front protect the operator when the first pallet is removed.'],
      ['What is the difference between pallet flow and carton flow racking?', 'Pallet flow racking moves full pallets for bulk picking or dispatch. Carton flow racking uses lighter roller or wheel lanes for cartons and totes, usually at waist height for fast manual order picking.'],
      ['What are the requirements for flow racking to work reliably?', 'Flow lanes need pallets or cartons of consistent size, weight and base quality, because damaged or irregular pallets can stop in the lane. Load details are reviewed during design so the rollers and brakes suit the actual goods.'],
    ],
  },
  {
    file: 'mezzanine-floors.html', id: 'mezzanine', num: '08', tag: 'Structural expansion',
    official: {"line":"Create additional storage or operational space within existing buildings.","text":"A multi-tier mezzanine multiplies usable storage space by creating multiple levels."},
    codes: "IS 800 and IS 1893 seismic checks", codesShort: "IS 800",
    name: 'Mezzanine Floors and Platforms',
    aka: "mezzanine flooring, steel mezzanine, industrial mezzanine floor, warehouse mezzanine, structural mezzanine, storage platform",
    title: 'Mezzanine Floor Manufacturer in Hyderabad, India | ProRack Storage Solutions',
    updated: '2026-12-12',
    guide: ['rack-supported-vs-free-standing-mezzanine.html', 'Rack-supported vs free-standing mezzanine: which to choose'],
    description: 'Industrial mezzanine floors and rack-supported platforms with floor loads from 350 to 2,000 kg/m² and more, engineered in Tekla and RSTAB. Made in Hyderabad.',
    image: 'assets/editorial-photography/mezzanine-floors.webp',
    alt: 'Industrial warehouse mezzanine floor platform structure',
    answer: 'An industrial mezzanine floor is a structural steel platform built inside an existing building to add usable floor area without extending the building. ProRack designs free-standing and rack-supported mezzanines for floor loads from 350 kg/m² to 2,000 kg/m² and more, engineered in Tekla Structures and RSTAB.',
    specs: [['Floor loading', '350 kg/m² to 2,000 kg/m² and more'], ['Types', 'Free-standing structural steel or rack-supported'], ['Decking', 'Heavy-duty grating, chequered plate or particle board'], ['Engineering', 'Tekla Structures and RSTAB'], ['Best for', 'Sorting hubs, office-over-storage, assembly lines, buffer staging']],
    how: ['Columns and beams carry a new floor at an intermediate height in the building. A free-standing mezzanine has its own steel frame, while a rack-supported mezzanine uses the racking below as its structure.', 'Stairs, handrails, gates and loading points are designed with the floor. Column positions are coordinated with the slab, the racking below and the material flow.'],
    choose: ['You need more floor area but cannot extend the building', 'You want offices, packing or assembly above storage', 'The building has clear height above the working floor', 'You want space that can later be moved or extended'],
    alternatives: [['multi-tier-shelving.html', 'Multi-tier shelving', 'when the upper levels are only for picking aisles'], ['vna-racking.html', 'VNA racking', 'to use height for pallet storage'], ['selective-pallet-racking.html', 'Selective pallet racking', 'for pallet storage below the mezzanine'], ["rack-clad-buildings.html","Rack-clad buildings","when a new building will be designed around the storage"]],
    faq: [
      ['What is a mezzanine floor?', 'A mezzanine floor is an intermediate floor built inside a building, between the main floor and the roof, to add usable floor area without extending the building. In warehouses and factories it is usually a structural steel platform used for storage, offices, packing or assembly.'],
      ['What floor loads can a ProRack mezzanine carry?', 'ProRack mezzanine floors are designed for floor loads from 350 kg/m² to 2,000 kg/m² and more. The design load is set from the intended use, such as offices, storage or machinery, and confirmed in the structural design.'],
      ['What is the difference between a free-standing and a rack-supported mezzanine?', 'A free-standing mezzanine, also called a self-supporting or structural steel mezzanine, has its own columns and beams and leaves an open floor below. A rack-supported mezzanine, also called a pallet rack mezzanine, uses the storage racking as its structure, which is efficient when the area below is used for racking.'],
      ['Do mezzanine floors need approvals?', 'Requirements vary by state and building use, so check with the local authority and fire consultant early. ProRack prepares the structural design and drawings in Tekla Structures and RSTAB as part of the project.'],
      ['How much does a mezzanine floor cost per square foot in India?', 'The cost depends on the floor area, the design load, the height, the decking, stairs and handrails, fire requirements and installation. Because these change from project to project, a reliable price per square foot comes from a quotation based on your layout and loads. ProRack prepares quotations from your building drawings and intended use.'],
    ],
  },
  {
    "file": "double-deep-racking.html",
    "official": {"line":"Higher density without compromising flexibility.","text":"Designed for higher storage-density requirements, double-deep racking uses two rack bays to increase the rack-to-aisle ratio.","bestFor":["Medium SKU volumes","Higher storage density","Cold storage applications"]},
    "id": "double-deep",
    "num": "09",
    "tag": "Two-deep storage",
    "name": "Double-Deep Pallet Racking",
    "title": "Double-Deep Pallet Racking Manufacturer, Hyderabad | ProRack Storage Solutions",
    "description": "Double-deep pallet racking stores pallets two deep with reach trucks, cutting aisles and adding pallet positions. Designed and made in Hyderabad.",
    "image": "assets/solutions/pallet-racking-systems.webp",
    "alt": "Pallet racking with blue uprights and orange beams in a high-bay warehouse",
    "caption": "Illustration: pallet racking in a high-bay warehouse",
    "aka": "double deep racking, double-deep racks, two-deep pallet racking",
    "answer": "Double-deep pallet racking places two runs of pallet racking one behind the other, so each side of the aisle holds pallets two deep. A double-deep reach truck with telescopic forks reaches the rear pallet, so one aisle serves four rows of pallets instead of two. ProRack designs and manufactures it in Hyderabad and installs it across India.",
    "specs": [
      [
        "Depth",
        "Two pallets deep on each side of the aisle"
      ],
      [
        "Pallet access",
        "Front pallets directly; rear pallets once the front position is empty"
      ],
      [
        "Handling equipment",
        "Double-deep reach trucks with telescopic forks"
      ],
      [
        "Stock rotation",
        "Last in, first out within each two-deep position"
      ],
      [
        "Aisles",
        "About half as many working aisles as single-deep racking"
      ],
      [
        "Best for",
        "Two or more pallets per SKU, FMCG, beverages, building materials"
      ]
    ],
    "how": [
      "Two runs of standard pallet racking stand one behind the other, and the reach truck extends its forks to place or pick the rear pallet. Uprights, beams and safety accessories come from the same family as selective racking, so double-deep and single-deep runs can share a building.",
      "Because the rear pallet is reached through the front position, each two-deep location usually holds the same SKU. Rack alignment, beam heights and pallet quality are checked during design so the telescopic forks enter cleanly."
    ],
    "choose": [
      "You hold at least two pallets of most SKUs",
      "You need more pallet positions than selective racking gives, without moving to drive-in",
      "You use or plan to buy double-deep reach trucks",
      "Strict first-in, first-out is not needed for every pallet"
    ],
    "alternatives": [
      [
        "selective-pallet-racking.html",
        "Selective pallet racking",
        "when every pallet must be directly accessible"
      ],
      [
        "push-back-racking.html",
        "Push-back racking",
        "for deeper LIFO lanes with standard forklifts"
      ],
      [
        "drive-in-racking.html",
        "Drive-in racking",
        "for bulk storage of a few SKUs"
      ]
    ],
    "faq": [
      [
        "What is double-deep pallet racking?",
        "It is pallet racking arranged two pallets deep on each side of the aisle. A double-deep reach truck with telescopic forks places and retrieves the rear pallet, so fewer aisles are needed and more pallets fit on the same floor area."
      ],
      [
        "Which forklift is needed for double-deep racking?",
        "A double-deep reach truck, or another truck with telescopic or pantograph forks that can reach the second pallet. Standard counterbalance forklifts cannot reach the rear position. Lift height and fork reach are matched to the racking during design."
      ],
      [
        "What is the difference between double-deep and selective racking?",
        "Selective racking is one pallet deep, so every pallet is directly accessible. Double-deep racking is two pallets deep, which removes aisles and adds positions but gives direct access only to the front pallet. It suits operations with at least two pallets per SKU."
      ]
    ],
    "updated": "2026-12-12"
  },
  {
    "file": "push-back-racking.html",
    "id": "push-back",
    "num": "10",
    "tag": "Dense LIFO lanes",
    "name": "Push-Back Racking",
    "title": "Push-Back Pallet Racking Manufacturer, Hyderabad | ProRack Storage Solutions",
    "description": "Push-back pallet racking stores 2 to 5 pallets deep on carts or rollers, loaded and picked from one aisle with standard forklifts. Made in Hyderabad.",
    "image": "assets/editorial-photography/solutions-warehouse-overview.webp",
    "alt": "Aerial view of pallet racking rows and forklifts in a large warehouse",
    "caption": "Illustration: high-density pallet racking layout",
    "aka": "push back racking, push back racks, pushback pallet racking, dynamic LIFO racking",
    "answer": "Push-back racking is high-density pallet racking in which pallets sit on nested carts or inclined rollers. A forklift pushes each new pallet in from the aisle, moving the pallets behind it back; when the front pallet is taken, the next one rolls forward. Lanes are typically 2 to 5 pallets deep and work last-in, first-out from a single aisle.",
    "specs": [
      [
        "Lane depth",
        "Typically 2 to 5 pallets"
      ],
      [
        "Stock rotation",
        "Last in, first out (LIFO)"
      ],
      [
        "Carriers",
        "Nested carts on inclined rails, or inclined roller beds"
      ],
      [
        "Handling equipment",
        "Standard counterbalance or reach forklifts"
      ],
      [
        "Pallet access",
        "One SKU per lane, picked from the front"
      ],
      [
        "Best for",
        "FMCG, beverages, cold stores, several pallets per SKU"
      ]
    ],
    "how": [
      "Each lane slopes gently towards the aisle. When a pallet is loaded, the forklift uses it to push the stored pallets back up the slope; when a pallet is taken, gravity brings the next one forward to the pick face. Forklifts never enter the racking.",
      "Because loading and picking happen from the same aisle, push-back racking needs only one working aisle per block, which suits buildings where a second aisle for flow racking is not possible. Carriers and end stops are selected for the pallet weights and lane depth of the project."
    ],
    "choose": [
      "You store several pallets of each SKU",
      "You want more density than selective racking but keep standard forklifts",
      "Last-in, first-out rotation is acceptable",
      "Only one side of the racking can have an aisle"
    ],
    "alternatives": [
      [
        "flow-racking.html",
        "Pallet flow racking",
        "when strict first-in, first-out rotation is needed"
      ],
      [
        "drive-in-racking.html",
        "Drive-in racking",
        "for deeper lanes of a single SKU at lower cost"
      ],
      [
        "pallet-shuttle-racking.html",
        "Pallet shuttle racking",
        "for very deep lanes without driving into the racking"
      ]
    ],
    "faq": [
      [
        "How deep can push-back racking lanes be?",
        "Push-back lanes are typically 2 to 5 pallets deep. The depth depends on pallet weight, the carrier type and the building, and is fixed during layout design."
      ],
      [
        "Is push-back racking FIFO or LIFO?",
        "Push-back racking is last-in, first-out, because pallets are loaded and picked from the same aisle. For first-in, first-out rotation, pallet flow racking loads from one aisle and picks from the other."
      ],
      [
        "What is the difference between push-back and drive-in racking?",
        "In drive-in racking the forklift drives into the lane. In push-back racking the forklift stays in the aisle and the pallets move on carts or rollers, which is faster, reduces rack damage and allows a different SKU in each lane."
      ]
    ],
    "updated": "2026-12-12"
  },
  {
    "file": "pallet-shuttle-racking.html",
    "official": {"line":"RF shuttle racking for high-density storage.","text":"RF shuttle racking is part of the ProRack automated and high-density storage range, alongside ASRS shuttle, stacker crane ASRS and mini load ASRS."},
    "id": "shuttle",
    "num": "11",
    "tag": "Semi-automated density",
    "name": "Pallet Shuttle Racking",
    "title": "Radio Shuttle (RF Shuttle) Pallet Racking | ProRack Storage Solutions",
    "description": "Pallet shuttle (radio shuttle) racking: a battery shuttle moves pallets in deep lanes, FIFO or LIFO, for cold stores and bulk stock. Designed in Hyderabad.",
    "image": "assets/solutions/asrs-high-density-shuttles.webp",
    "alt": "High-bay racking with a stacker crane aisle and a pallet shuttle carrier in a storage channel",
    "caption": "AI-generated concept: pallet shuttle in a storage channel",
    "aka": "radio shuttle racking, RF shuttle racking, shuttle pallet racking, satellite racking, semi-automated pallet storage",
    "answer": "Pallet shuttle racking, also called radio shuttle racking, is high-density racking in which a battery-powered shuttle runs on rails inside each storage channel. The forklift places pallets at the channel entrance and the shuttle carries each one to the next free position. Channels can be much deeper than push-back or drive-in lanes, and the system can run first-in, first-out or last-in, first-out.",
    "specs": [
      [
        "Operation",
        "Battery shuttle on rails, controlled by remote or warehouse software"
      ],
      [
        "Stock rotation",
        "FIFO (load and pick at opposite ends) or LIFO (one end)"
      ],
      [
        "Channel depth",
        "Deep channels; depth set by throughput and the shuttle model"
      ],
      [
        "Handling equipment",
        "Standard forklifts place pallets and move the shuttle"
      ],
      [
        "Upgrade path",
        "Four-way shuttles and fully automated systems"
      ],
      [
        "Best for",
        "Cold stores, FMCG, beverages, bulk stock of few SKUs"
      ]
    ],
    "how": [
      "Pallets rest on rails in long channels. The forklift sets the shuttle in a channel and places pallets at the entrance; the shuttle lifts each pallet slightly, carries it along the channel and sets it down at the next free position. To retrieve, the shuttle brings pallets back to the face.",
      "Because forklifts never drive into the racking, damage is reduced and the forklift keeps working while the shuttle moves pallets. ProRack designs the racking structure, rail tolerances and channel layout to suit the shuttle model selected for the project."
    ],
    "choose": [
      "You hold many pallets of relatively few SKUs",
      "Space is expensive, as in chilled and frozen storage",
      "You want density without forklifts driving into the racking",
      "You may automate further later"
    ],
    "alternatives": [
      [
        "drive-in-racking.html",
        "Drive-in racking",
        "for dense storage with lower equipment cost"
      ],
      [
        "push-back-racking.html",
        "Push-back racking",
        "for shorter LIFO lanes without shuttles"
      ],
      [
        "asrs-racking.html",
        "ASRS racking",
        "for fully automated storage and retrieval"
      ]
    ],
    "faq": [
      [
        "What is a radio shuttle racking system?",
        "It is high-density pallet racking in which a battery-powered shuttle, controlled by radio remote or warehouse software, moves pallets along rails inside deep storage channels. Forklifts only load and unload the channel ends."
      ],
      [
        "Can pallet shuttle racking work in cold storage?",
        "Yes. Shuttle racking is widely used in chilled and frozen stores because it packs more pallets into expensive refrigerated space. Shuttles and batteries rated for low temperatures are specified for freezer use."
      ],
      [
        "Is pallet shuttle racking FIFO or LIFO?",
        "Either. With loading at one end and picking at the other it is first-in, first-out; with loading and picking at the same end it is last-in, first-out. The choice is made during layout design."
      ]
    ],
    "updated": "2026-12-12"
  },
  {
    "file": "mobile-racking.html",
    "official": {"line":"High-density storage with controlled access.","text":"Motorised rack systems move laterally to create access aisles only when required, helping maximise storage capacity while retaining SKU selectivity. Mobile shelving also suits archival records management."},
    "id": "mobile",
    "num": "12",
    "tag": "Movable-base storage",
    "name": "Mobile Pallet Racking and Mobile Shelving",
    "title": "Mobile Pallet Racking and Mobile Compactor Storage | ProRack Storage Solutions",
    "description": "Mobile pallet racking and mobile shelving (compactors) on moving bases open one aisle at a time, so far more storage fits on the same floor. Made in India.",
    "image": "assets/editorial-photography/indian-rack-installation-concept.webp",
    "alt": "Engineer tightening a racking upright base plate while a colleague checks alignment with a laser level",
    "caption": "Illustration: racking installation and levelling",
    "aka": "mobile racks, mobile compactor, compactor storage, mobile shelving system, movable racking",
    "answer": "Mobile racking places pallet racking or shelving on bases that move along rails in the floor. Instead of an aisle between every pair of rows, the rows close together and a single aisle opens where it is needed, so much more storage fits on the same floor area. Mobile shelving, often called a mobile compactor, applies the same idea to shelving for files, spares and small goods.",
    "specs": [
      [
        "Types",
        "Motorised mobile pallet racking; manual or crank-operated mobile shelving"
      ],
      [
        "Aisles",
        "One working aisle per block, opened on demand"
      ],
      [
        "Floor",
        "Rails set in or on a level floor slab"
      ],
      [
        "Safety",
        "Aisle sensors and safety devices on motorised systems"
      ],
      [
        "Handling equipment",
        "Standard forklifts (pallet racking) or hand picking (shelving)"
      ],
      [
        "Best for",
        "Cold stores, archives, spares stores, slow-moving stock"
      ]
    ],
    "how": [
      "Each row of racking or shelving sits on a base with wheels running on floor rails. On a motorised system the operator selects an aisle and the bases move apart to open it; on mobile shelving a handle or crank moves the units. All other aisles stay closed.",
      "Because the whole storage block moves, the floor, rails and anchoring are designed together with the racking. Motorised pallet systems include safety devices that stop movement when a person or object is detected in the aisle."
    ],
    "choose": [
      "Floor space is limited or expensive, as in cold stores",
      "Each item is accessed less often, such as archives, spares or slow movers",
      "You need access to every pallet or shelf while keeping density high",
      "The floor can take rails, or a new slab is being laid"
    ],
    "alternatives": [
      [
        "selective-pallet-racking.html",
        "Selective pallet racking",
        "when many forklifts must work at the same time"
      ],
      [
        "shelving-systems.html",
        "Long span and boltless shelving",
        "for static shelving at lower cost"
      ],
      [
        "vna-racking.html",
        "VNA racking",
        "for density with fixed aisles in tall buildings"
      ]
    ],
    "faq": [
      [
        "What is a mobile compactor storage system?",
        "A mobile compactor is shelving mounted on bases that move on floor rails. The shelves close together when not in use and open one aisle at a time, so the same room holds far more shelving than with fixed aisles. It is common for files, records, spares and small parts."
      ],
      [
        "Where is mobile pallet racking used?",
        "Mobile pallet racking suits chilled and frozen stores, where refrigerated space is expensive, and warehouses with slow-moving stock. Because only one aisle is open at a time, it is less suited to operations where many forklifts work in the same block."
      ],
      [
        "Does mobile racking need a special floor?",
        "Yes. The bases run on rails fixed in or on the floor slab, and the floor must be level and strong enough for the moving load. Rail installation and floor checks are part of the design."
      ]
    ],
    "updated": "2026-12-12"
  },
  {
    "file": "asrs-racking.html",
    "official": {"line":"When space and throughput matter most.","text":"Automated storage systems combine racking, material-handling equipment and control systems to automatically store and retrieve goods with precision and speed. Other solutions include RF shuttle racking, ASRS shuttle, stacker crane ASRS and mini load ASRS.","benefits":["High storage density","Increased throughput","Improved picking accuracy","Real-time inventory control","Reduced manual handling","Improved operational safety"]},
    "id": "asrs",
    "num": "13",
    "tag": "Automation-ready structure",
    "name": "ASRS Automated Storage and Retrieval Systems",
    "title": "ASRS: Automated Storage and Retrieval Systems | ProRack Storage Solutions",
    "description": "Racking for automated storage and retrieval systems (ASRS): unit load and mini load cranes, pallet and four-way shuttles and VLMs. Engineered in Hyderabad.",
    "image": "assets/solutions/asrs-high-density-shuttles.webp",
    "alt": "Automated high-bay racking with a stacker crane aisle and a pallet shuttle carrier",
    "caption": "AI-generated concept: automated high-bay storage",
    "aka": "automated storage and retrieval system, AS/RS, stacker crane ASRS, mini load ASRS, ASRS shuttle, automated warehouse racking, stacker crane racking, shuttle ASRS",
    "answer": "An automated storage and retrieval system (ASRS) stores and retrieves goods with machines such as stacker cranes or shuttles, controlled by software, instead of forklifts. The racking is the structure the machines run in, and it must be built to much tighter tolerances than manual racking. ProRack engineers automation-compatible racking for unit load, mini load, shuttle and vertical storage systems, with equipment and integration confirmed during engineering.",
    "specs": [
      [
        "Unit load ASRS",
        "Stacker cranes storing full pallets in high-bay aisles"
      ],
      [
        "Mini load ASRS",
        "Cranes or shuttles storing totes and cartons"
      ],
      [
        "Shuttle ASRS",
        "Pallet shuttles, four-way shuttles and multi-shuttle tote systems"
      ],
      [
        "Vertical storage",
        "Vertical lift modules (VLM) and vertical carousels"
      ],
      [
        "Structure",
        "Tight tolerances for straightness, plumb and rail alignment"
      ],
      [
        "Best for",
        "High throughput, long operating hours, cold stores, scarce labour"
      ]
    ],
    "how": [
      "In an ASRS the racking, the handling machines and the control software work as one system. Cranes or shuttles move along rails fixed to the racking and floor, so the structure is designed to the deflection and alignment limits of the machines as well as to the loads.",
      "Racking for automated systems can also carry the roof and walls in a rack-clad building. ProRack prepares the structural design in Tekla Structures and RSTAB and coordinates the interfaces with the automation equipment selected for the project."
    ],
    "choose": [
      "Throughput is high and runs over long hours",
      "Labour is scarce or the work is repetitive",
      "The building is tall, or a new high-bay building is planned",
      "Accuracy and traceability of every movement matter"
    ],
    "alternatives": [
      [
        "pallet-shuttle-racking.html",
        "Pallet shuttle racking",
        "for semi-automated density with forklifts"
      ],
      [
        "rack-clad-buildings.html",
        "Rack-clad buildings",
        "when the racking will also carry the building"
      ],
      [
        "vna-racking.html",
        "VNA racking",
        "for tall manual storage with guided trucks"
      ]
    ],
    "faq": [
      [
        "What is the full form of ASRS?",
        "ASRS stands for automated storage and retrieval system: racking served by machines such as stacker cranes or shuttles that store and retrieve pallets or totes without forklift drivers."
      ],
      [
        "What does ASRS stand for?",
        "ASRS stands for automated storage and retrieval system: racking combined with machines such as stacker cranes or shuttles, and control software, that store and retrieve goods without forklifts."
      ],
      [
        "What types of ASRS are there?",
        "The main types are unit load ASRS for pallets, mini load ASRS for totes and cartons, shuttle systems including four-way and multi-shuttle systems, cube-based bin storage, vertical lift modules and vertical carousels. The right type depends on load size, throughput and building height."
      ],
      [
        "Why does ASRS racking need tighter tolerances?",
        "Cranes and shuttles run on rails fixed to the racking and position loads automatically, so small errors in straightness, level or alignment can stop the machines. The racking is therefore designed and installed to the tolerances set by the equipment."
      ]
    ],
    "updated": "2026-12-12"
  },
  {
    "file": "rack-clad-buildings.html",
    "official": {"line":"Integrate the racking structure into the building itself.","text":"Rack-supported warehouses use the racking as the building structure for highly dense storage applications."},
    "codes": "EN 15512, IS 800, IS 875 wind and IS 1893 seismic checks",
    "codesShort": "EN 15512, IS 800 and IS 875",
    "id": "rack-clad",
    "num": "14",
    "tag": "Racking as the building",
    "name": "Rack-Supported Warehouses",
    "title": "Rack-Supported Warehouse and Rack-Clad Building | ProRack Storage Solutions",
    "description": "Rack-clad (rack-supported) warehouse buildings: the racking carries the roof and wall cladding, for high-bay, automated and cold storage. Engineered in India.",
    "image": "assets/solutions/asrs-high-density-shuttles.webp",
    "alt": "High-bay racking structure with a stacker crane aisle and walkways",
    "caption": "AI-generated concept: high-bay storage of the kind often built as a rack-clad building",
    "aka": "rack-clad building, rack-supported building, clad-rack warehouse, rack building, high-bay rack-clad store",
    "answer": "A rack-clad building, also called a rack-supported building, is a warehouse in which the racking is the building structure: the roof and wall cladding are fixed directly to the racking, with no separate steel building frame. It suits tall, dense storage such as automated high-bay stores and cold stores. ProRack coordinates rack-clad projects from engineering through fabrication and erection.",
    "specs": [
      [
        "Structure",
        "Racking carries the roof, walls, wind and seismic loads"
      ],
      [
        "Typical use",
        "High-bay automated stores, cold stores, dense pallet storage"
      ],
      [
        "Design loads",
        "Storage loads plus wind (IS 875) and seismic (IS 1893) actions"
      ],
      [
        "Building height",
        "Set by site rules and the storage system"
      ],
      [
        "Approvals",
        "Building and fire approvals as for any warehouse"
      ],
      [
        "Best for",
        "New buildings designed around the storage system"
      ]
    ],
    "how": [
      "In a conventional warehouse, racking stands inside a separate steel building. In a rack-clad building the racking columns and bracing are designed to carry the roof, wall cladding, wind and seismic loads as well as the stored goods, so one structure does both jobs.",
      "Because storage and building are designed together, rack-clad buildings suit automated systems and cold stores, where height and density matter most. The design is prepared in Tekla Structures and RSTAB and coordinated with the cladding, fire protection and automation interfaces."
    ],
    "choose": [
      "You are planning a new building around a storage system",
      "Storage will be tall, dense or automated",
      "Land is limited and height is available",
      "You want one engineered structure for storage and building"
    ],
    "alternatives": [
      [
        "asrs-racking.html",
        "ASRS racking",
        "for automated storage inside a conventional building"
      ],
      [
        "vna-racking.html",
        "VNA racking",
        "for tall manual storage in an existing building"
      ],
      [
        "cold-storage-racking.html",
        "Cold storage racking",
        "for racking inside an existing cold store"
      ]
    ],
    "faq": [
      [
        "What is a rack-clad building?",
        "It is a warehouse where the storage racking also forms the building structure. The roof and walls are fixed to the racking, so there is no separate building frame."
      ],
      [
        "What is the difference between a rack-clad and a conventional warehouse?",
        "In a conventional warehouse the racking is free-standing inside a separate building. In a rack-clad building the racking carries the building loads too, which avoids a second structure and suits tall, dense or automated storage. The storage layout must be fixed early, because the building is built around it."
      ],
      [
        "Do rack-clad buildings need approvals?",
        "Yes. A rack-clad building is a building, so it needs the same planning, structural and fire approvals as any warehouse. Requirements vary by state, so check with the local authority and fire consultant early."
      ]
    ],
    "updated": "2026-12-12"
  },
  {
    "file": "cold-storage-racking.html",
    "id": "cold-storage",
    "num": "15",
    "tag": "Chilled and frozen",
    "name": "Cold Storage Racking",
    "title": "Cold Storage Racking for Cold Rooms and Freezers | ProRack Storage Solutions",
    "description": "Cold storage racking for chilled and frozen warehouses: drive-in, shuttle, mobile and selective systems that fit more pallets into refrigerated space.",
    "image": "assets/editorial-photography/drive-in-drive-through-racking.webp",
    "alt": "Drive-in pallet racking with a forklift entering a storage lane",
    "caption": "Illustration: drive-in racking, a common cold store layout",
    "aka": "cold room racking, freezer racking, cold store racks, refrigerated warehouse racking",
    "answer": "Cold storage racking is pallet racking designed for chilled and frozen warehouses. Because refrigerated space is expensive to build and run, cold stores usually favour dense systems such as drive-in, pallet shuttle and mobile racking, alongside selective racking for fast movers. ProRack designs cold storage racking for the temperature, pallet loads and handling equipment of each store.",
    "specs": [
      [
        "Store types",
        "Chilled and frozen stores, cold rooms and blast-freezer buffers"
      ],
      [
        "Common systems",
        "Drive-in, pallet shuttle, mobile and selective racking"
      ],
      [
        "Finish",
        "Coatings suited to cold, humid conditions; galvanised options"
      ],
      [
        "Floor",
        "Anchoring designed for the insulated floor build-up"
      ],
      [
        "Handling equipment",
        "Forklifts and shuttles rated for low temperatures"
      ],
      [
        "Best for",
        "Food, dairy, frozen foods, pharmaceuticals, agriculture"
      ]
    ],
    "how": [
      "Every cubic metre of a cold store costs money to build and to keep cold, so layouts aim to store as many pallets as possible in the refrigerated volume. Dense systems remove aisles, while selective racking is kept for products that move quickly.",
      "Racking in cold stores works with insulated floors, condensation and low temperatures, so anchoring, finishes and clearances to evaporators and doors are considered in the design. Stock rotation decides between drive-through, drive-in, shuttle and flow options."
    ],
    "choose": [
      "You are building or refitting a chilled or frozen store",
      "Refrigerated space is the main cost",
      "You hold many pallets of each product",
      "You need FIFO control for dated products"
    ],
    "alternatives": [
      [
        "drive-in-racking.html",
        "Drive-in racking",
        "for dense block storage of few SKUs"
      ],
      [
        "pallet-shuttle-racking.html",
        "Pallet shuttle racking",
        "for deep FIFO or LIFO lanes without driving into the racking"
      ],
      [
        "mobile-racking.html",
        "Mobile racking",
        "for density with access to every pallet"
      ]
    ],
    "faq": [
      [
        "Which racking is best for cold storage?",
        "It depends on the number of SKUs and the stock rotation. Drive-in and pallet shuttle racking suit many pallets of few products, mobile racking gives density with access to every pallet, and selective racking suits fast-moving products. Many cold stores combine two systems."
      ],
      [
        "Does racking for freezers need a special finish?",
        "The racking is designed for the low temperature and humid conditions of the store, and finishes such as powder coating or galvanising are selected to resist corrosion. Anchoring is designed around the insulated floor."
      ],
      [
        "How do you keep FIFO in a cold store?",
        "Drive-through racking, pallet flow racking and FIFO shuttle channels load from one side and pick from the other, so the oldest pallet leaves first. Selective racking with good warehouse software also supports FIFO."
      ]
    ],
    "updated": "2026-12-12"
  },
  {
    "file": "shelving-systems.html",
    "official": {"line":"Efficient storage for manual operations.","text":"ProRack shelving solutions address applications ranging from light-duty parts storage to multi-level picking and high-volume manual operations.","benefits":["Heavy-duty shelving: for medium-to-heavy goods and mixed palletised and non-palletised storage","Bolt-free shelving: flexible, scalable shelving for light-duty and spare-parts storage","Carton and bin flow racking: gravity-based storage designed for efficient picking and FIFO operations","Multi-tier shelving: multiple storage levels that make better use of warehouse height"]},
    "codes": "IS 800 and IS 1893 seismic checks",
    "codesShort": "IS 800",
    "id": "shelving",
    "num": "16",
    "tag": "Hand-loaded storage",
    "name": "Heavy-Duty, Bolt-Free and Long Span Shelving",
    "title": "Long Span, Boltless and Heavy-Duty Shelving Racks | ProRack Storage Solutions",
    "description": "Long span, boltless and heavy-duty shelving and small parts racking for cartons, spares and bins, with steel or board decks. Designed and made in Hyderabad.",
    "image": "assets/solutions/multi-tier-shelving.webp",
    "alt": "Steel shelving with bins and cartons over several picking levels",
    "caption": "Illustration: shelving with bins and cartons",
    "aka": "bolt-free shelving, boltless shelving, industrial shelving, storage racks, warehouse shelving, long span racks, boltless racks, rivet shelving, small parts racks, bin racks",
    "answer": "Shelving is storage for goods that are loaded and picked by hand rather than by forklift. Long span shelving uses beams and decks for cartons and medium-duty goods, boltless shelving assembles without bolts for light and medium loads, and bin or small parts racking organises components in bins. ProRack designs and makes shelving in Hyderabad and can build it into multi-tier systems.",
    "specs": [
      [
        "Types",
        "Long span, boltless, heavy-duty and bin shelving"
      ],
      [
        "Loading",
        "Hand-loaded cartons, spares, parts and bins"
      ],
      [
        "Decking",
        "Steel panels, particle board, plywood or mesh"
      ],
      [
        "Adjustment",
        "Shelf levels adjustable on the upright pitch"
      ],
      [
        "Expansion",
        "Can be built into multi-tier shelving with walkways"
      ],
      [
        "Best for",
        "Spares stores, e-commerce picking, retail back rooms, archives"
      ]
    ],
    "how": [
      "Upright frames carry beams or shelf panels at adjustable heights, and decks are chosen for the load and the goods. Shelving is sized by the load per shelf and the number of levels a person can reach, with steps or a ladder for the top level.",
      "When the building is tall, shelving can be stacked into multi-tier systems with walkways and stairs, or combined with carton flow racking for fast picking faces."
    ],
    "choose": [
      "Goods are picked by hand, not by forklift",
      "You store cartons, spares, components or files",
      "You want adjustable levels that change with the stock",
      "You may add levels later as a multi-tier system"
    ],
    "alternatives": [
      [
        "multi-tier-shelving.html",
        "Multi-tier shelving",
        "to use the building height for picking"
      ],
      [
        "flow-racking.html",
        "Carton flow racking",
        "for fast FIFO picking of cartons"
      ],
      [
        "mobile-racking.html",
        "Mobile shelving",
        "to fit more shelving into the same room"
      ]
    ],
    "faq": [
      [
        "What is a slotted angle rack?",
        "A slotted angle rack is shelving made from L-shaped steel angles punched with slots, with steel shelf panels bolted on at the heights needed. It is used for light and medium loads in offices, shops, stores and small godowns. Boltless and long span shelving serve the same uses with faster assembly and, for long span shelving, wider and heavier shelves."
      ],
      [
        "What is the difference between slotted angle racks and boltless shelving?",
        "Slotted angle racks are assembled with nuts and bolts through slots in steel angles, so changing a shelf height means unbolting it. Boltless shelving locks together without nuts and bolts, so it assembles and adjusts faster. Long span shelving uses beams between upright frames to carry wider, heavier shelves. ProRack designs and makes boltless, long span and heavy-duty shelving in Hyderabad."
      ],
      [
        "What is the difference between long span and boltless shelving?",
        "Long span shelving uses beams between upright frames to carry wide shelves for cartons and medium-duty goods. Boltless shelving locks together without nuts and bolts and is used for lighter loads and fast assembly. Both have adjustable shelf levels."
      ],
      [
        "How much load can industrial shelving carry?",
        "Capacity depends on the shelving type, shelf width, decking and number of levels, and is confirmed by the load chart for each project. Heavy-duty long span shelving carries much more per shelf than light boltless shelving."
      ],
      [
        "Can shelving be turned into a multi-tier system later?",
        "Yes, if it is planned for. Shelving designed as the base of a multi-tier system has uprights and connections sized to carry walkways and the upper levels. Adding levels to existing shelving needs a structural check first."
      ]
    ],
    "updated": "2026-12-12"
  },
  {
    "file": "specialised-storage-racks.html",
    "codes": "IS 800 and IS 1893 seismic checks",
    "codesShort": "IS 800",
    "id": "specialised",
    "num": "17",
    "tag": "Engineered for the load",
    "name": "Specialised Industrial Storage Racks",
    "title": "Coil, Sheet Metal, Tyre, Die and Drum Storage Racks | ProRack Storage Solutions",
    "description": "Specialised racks for coils, sheet metal, tyres, dies and moulds, drums, cable reels, bars and garments, engineered for each load. Made in Hyderabad.",
    "image": "assets/solutions/cantilever-flow-storage.webp",
    "alt": "Cantilever racking holding pipes and timber beside carton flow shelving",
    "caption": "Illustration: long-goods and carton storage",
    "aka": "coil racks, sheet storage racks, tyre racks, die racks, mould racks, drum racks, cable drum racks, bar racks, garment racks, galvanised outdoor racks",
    "answer": "Specialised storage racks are racks designed around one awkward load rather than a standard pallet: coils, sheet metal, tyres, dies and moulds, drums and barrels, cable reels, long bars or hanging garments. ProRack engineers each rack for the shape, weight and handling method of the load, from crane-loaded pull-out racks to outdoor galvanised structures.",
    "specs": [
      [
        "Metals",
        "Coil racks and cradles, sheet metal pull-out racks, vertical bar racks"
      ],
      [
        "Tooling",
        "Heavy-duty die and mould racks with roll-out shelves"
      ],
      [
        "Industrial",
        "Drum and barrel racks, cable drum and reel racks"
      ],
      [
        "Automotive",
        "Tyre racks and automotive component racks"
      ],
      [
        "Other",
        "Garment hanging racks, outdoor galvanised and hazardous material racks"
      ],
      [
        "Best for",
        "Steel service centres, automotive, cable, chemical and apparel sites"
      ]
    ],
    "how": [
      "Each rack starts from the load: its shape, weight, how often it moves and whether it is handled by forklift, crane or hand. Coils rest in cradles or on arms, sheets slide out on roll-out drawers for crane picking, dies sit on pull-out shelves, and cable drums turn on spindles for dispensing.",
      "Racks used outdoors are galvanised against corrosion, and racks for hazardous materials are planned with the site safety team for segregation and spill control. Seismic design to IS 1893 applies to specialised racks as it does to pallet racking."
    ],
    "choose": [
      "Your goods do not fit on a standard pallet",
      "Loads are handled by crane, forklift or hand in a specific way",
      "Floor stacking is causing damage or unsafe handling",
      "You need storage outdoors or for regulated materials"
    ],
    "alternatives": [
      [
        "cantilever-racking.html",
        "Cantilever racking",
        "for pipes, sections, timber and other long goods"
      ],
      [
        "stackable-nesting-racks.html",
        "Stackable and nesting racks",
        "for portable storage without fixed racking"
      ],
      [
        "selective-pallet-racking.html",
        "Selective pallet racking",
        "for palletised goods"
      ]
    ],
    "faq": [
      [
        "What is the best way to store steel coils?",
        "Coils are stored in cradles or racks that stop them rolling and support them evenly, with the layout chosen for crane or forklift handling. Coil weight, width and diameter set the rack design."
      ],
      [
        "How are sheet metal and dies stored safely?",
        "Sheet metal racks and die racks use roll-out or pull-out shelves so an overhead crane can lift the load straight up without reaching into the rack. Each shelf is rated for its load and has stops to prevent over-extension."
      ],
      [
        "Can ProRack design racks for tyres and cable drums?",
        "Yes. Tyre racks are sized for the tyre diameters stored, and cable drum racks use spindles or cradles so cable can be dispensed directly from the rack. Capacities are confirmed by design for each project."
      ]
    ],
    "updated": "2026-12-12"
  },
  {
    "file": "stackable-nesting-racks.html",
    "codes": "IS 800 steel design, with a rated stacking height for each design",
    "codesShort": "IS 800",
    "id": "stackable",
    "num": "18",
    "tag": "Portable storage",
    "name": "Stackable, Nesting and Collapsible Racks",
    "title": "Stackable, Nesting and Collapsible Racks and Stillages | ProRack Storage Solutions",
    "description": "Stackable, nesting and collapsible racks, stillages and storage cages: portable steel storage that stacks when full and folds or nests when empty.",
    "image": "assets/editorial-photography/group-project-delivery.webp",
    "alt": "Two engineers reviewing a racking layout drawing in a warehouse aisle",
    "caption": "Illustration: planning a storage layout",
    "aka": "stacking racks, post pallets, collapsible pallet racks, foldable racks, portable racks, rack pallets, pallet cages, stillages",
    "answer": "Stackable racks are portable steel frames, often called post pallets or rack pallets, that carry goods and stack on top of each other without fixed racking. Nesting racks slide into each other when empty, collapsible racks fold flat, and stillages and storage cages hold loose or awkward parts. They suit factories and warehouses that need storage that can move with production.",
    "specs": [
      [
        "Types",
        "Stackable racks, nesting racks, collapsible racks, stillages and wire mesh cages"
      ],
      [
        "Handling",
        "Forklift or pallet truck"
      ],
      [
        "Stacking",
        "Stacked several high when loaded; stack height set by load, design and floor"
      ],
      [
        "Empty return",
        "Nest or fold to save space and transport cost"
      ],
      [
        "Finish",
        "Painted or galvanised"
      ],
      [
        "Best for",
        "Automotive, manufacturing, textiles, temporary or seasonal storage"
      ]
    ],
    "how": [
      "Each rack has its own base and posts, so loaded racks can be lifted by forklift and stacked on top of each other, with location cups or pins keeping the stack aligned. When empty, nesting racks slide together and collapsible racks fold down, so they take a fraction of the space for storage or return transport.",
      "Because no fixed racking is needed, stackable racks can move as production changes and work in trucks, yards and temporary stores. Safe stack heights depend on the load, rack design and floor, and are set for each design."
    ],
    "choose": [
      "Storage must move with production or between sites",
      "You need temporary or seasonal storage",
      "Parts travel between suppliers and plants and racks return empty",
      "Fixed racking is not practical in the area"
    ],
    "alternatives": [
      [
        "selective-pallet-racking.html",
        "Selective pallet racking",
        "for permanent pallet storage"
      ],
      [
        "specialised-storage-racks.html",
        "Specialised storage racks",
        "for coils, dies, tyres and other awkward loads"
      ],
      [
        "shelving-systems.html",
        "Shelving",
        "for hand-picked parts and cartons"
      ]
    ],
    "faq": [
      [
        "What is the difference between stackable, nesting and collapsible racks?",
        "All three are portable racks. Stackable racks stack on each other when loaded, nesting racks slide into each other when empty, and collapsible racks fold flat when empty. Many designs combine stacking with nesting or folding."
      ],
      [
        "What are collapsible rack pallets used for?",
        "Collapsible rack pallets, also called foldable or collapsible racks, carry parts between suppliers, plants and warehouses and fold flat for the empty return trip. They are common in automotive and manufacturing supply chains."
      ],
      [
        "How high can stackable racks be stacked?",
        "It depends on the load, the rack design and the floor. Each design has a rated stacking height, and racks should only be stacked on level, sound floors with loads within their rating."
      ]
    ],
    "updated": "2026-12-12"
  },
];

// ---- template parts taken from solutions.html so header, footer and identity stay identical ----
const base = fs.readFileSync('solutions.html', 'utf8');
const head = base.slice(0, base.indexOf('<!-- Structured Data'));
const bodyOpen = base.match(/<body[^>]*>/)[0];
const preMain = base.slice(base.indexOf(bodyOpen) + bodyOpen.length, base.indexOf('<main'));
const postMain = base.slice(base.indexOf('</main>') + '</main>'.length);
const graph = [...base.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .flatMap(m => JSON.parse(m[1])['@graph'] || []);
const shared = graph.filter(n => ['Organization', 'LocalBusiness', 'WebSite'].includes(n['@type']));

function pageHead(s, url) {
  const img = `${O}/${s.image}`;
  return head
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(s.description)}">`)
    .replace(/<meta name="keywords" content="[^"]*">\n?\s*/, '')
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(s.title)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(s.description)}">`)
    .replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${img}">`)
    .replace(/\s*<meta property="og:image:width" content="\d+">\s*<meta property="og:image:height" content="\d+">/, '')
    .replace(/<meta property="og:image:alt" content="[^"]*">/, `<meta property="og:image:alt" content="${esc(s.alt)}">`)
    .replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${esc(s.title)}">`)
    .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${esc(s.description)}">`)
    .replace(/<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${img}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(s.title)}</title>`)
    .replace(/<link rel="preload" href="[^"]*" as="image"/, `<link rel="preload" href="${s.image}" as="image"`);
}

function jsonLd(s, url) {
  const nodes = [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: s.title, description: s.description, inLanguage: 'en-IN',
      isPartOf: { '@id': `${O}/#website` }, about: { '@id': `${url}#service` }, publisher: { '@id': `${O}/#organization` },
      primaryImageOfPage: { '@type': 'ImageObject', url: `${O}/${s.image}` }, breadcrumb: { '@id': `${url}#breadcrumb` }, dateModified: `${s.updated || UPDATED}T09:00:00+05:30` },
    { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${O}/` },
      { '@type': 'ListItem', position: 2, name: 'Solutions', item: `${O}/solutions.html` },
      { '@type': 'ListItem', position: 3, name: s.name, item: url }] },
    // Service, not Product: Google only accepts Product markup with a price, reviews or ratings,
    // and ProRack quotes per project. Search Console flagged the old Product markup as invalid.
    { '@type': 'Service', '@id': `${url}#service`, name: s.name, serviceType: `${s.name} design, manufacture and installation`,
      description: s.answer, image: `${O}/${s.image}`, url, category: 'Warehouse Racking System',
      brand: { '@type': 'Brand', name: 'ProRack Storage Solutions' }, provider: { '@id': `${O}/#organization` },
      areaServed: { '@type': 'Country', name: 'India' } },
    { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: s.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ...shared,
  ];
  return `  <!-- Structured data: page, breadcrumb, product, visible FAQ and company identity -->\n  <script type="application/ld+json">\n${JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }, null, 2)}\n  </script>\n</head>\n`;
}

function main(s) {
  const li = items => items.map(x => `<li>${esc(x)}</li>`).join('');
  return `  <main id="main-content" tabindex="-1">
    <section class="page-hero">
      <div class="shell">
        <span class="mono-tag">System ${s.num} / ${esc(s.tag)}</span>
        <h1>${esc(s.name)}</h1>
        <p class="system-answer">${esc(s.answer)}</p>${s.aka ? `
        <p class="system-aka"><strong>Also called:</strong> ${esc(s.aka)}.</p>` : ''}
        <div class="system-actions">
          <a href="contact.html?system=${s.id}" class="public-btn public-btn-primary">Request a layout and quotation</a>
          <a href="solutions.html#catalog" class="public-btn public-btn-ghost">All storage systems</a>
        </div>
      </div>
    </section>

    <nav class="shell system-breadcrumb" aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="solutions.html">Solutions</a> / <span aria-current="page">${esc(s.name)}</span></nav>

    <section class="editorial-section shell system-overview" aria-labelledby="specs-title">
      <div>
        <p class="eyebrow">At a glance</p>
        <h2 id="specs-title">${esc(s.name)} specifications</h2>
        <table class="system-specs">
          <caption>Indicative specifications. Final capacities and configurations are confirmed by project-specific structural design to ${esc(s.codesShort || 'EN 15512 and IS 800')}.</caption>
          <tbody>
${s.specs.map(([k, v]) => `            <tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('\n')}
            <tr><th scope="row">Design codes</th><td>${esc(s.codes || 'EN 15512, IS 800 and IS 1893 seismic checks')}</td></tr>
            <tr><th scope="row">Manufactured in</th><td>Hyderabad, Telangana, India; installed across India</td></tr>
          </tbody>
        </table>
      </div>
      <figure><img src="${s.image}" alt="${esc(s.alt)}" width="1600" height="1000" loading="lazy"><figcaption>${esc(s.caption || `${s.name} by ProRack AI`)}</figcaption></figure>
    </section>

    <section class="editorial-section shell system-copy" aria-labelledby="how-title">
      <p class="eyebrow">How it works</p>
      <h2 id="how-title">How ${esc(lower(s.name))} ${/[^s]s$/.test(s.name) ? 'work' : 'works'}</h2>
      ${s.how.map(p => `<p>${esc(p)}</p>`).join('\n      ')}${s.guide ? `\n      <p>Buying guide: <a class="text-link" href="${s.guide[0]}">${esc(s.guide[1])}</a></p>` : ''}
    </section>
${s.official ? `
    <section class="editorial-section shell system-copy" aria-labelledby="benefits-title">
      <p class="eyebrow">Key benefits</p>
      <h2 id="benefits-title">${esc(s.official.line)}</h2>${s.official.text ? `
      <p>${esc(s.official.text)}</p>` : ''}${s.official.benefits ? `
      <ul>${li(s.official.benefits)}</ul>` : ''}${s.official.bestFor ? `
      <p><strong>Best suited for:</strong> ${esc(s.official.bestFor.join(', '))}.</p>` : ''}
    </section>
` : ''}
    <section class="editorial-section shell system-fit" aria-labelledby="fit-title">
      <div>
        <p class="eyebrow">Is it the right fit?</p>
        <h2 id="fit-title">When to choose ${esc(lower(s.name))}</h2>
        <ul>${li(s.choose)}</ul>
      </div>
      <div>
        <p class="eyebrow">Compare</p>
        <h2>When another system may fit better</h2>
        <ul>${s.alternatives.map(([href, label, why]) => `<li><a class="text-link" href="${href}">${esc(label)}</a> ${esc(why)}.</li>`).join('')}</ul>
      </div>
    </section>

    <section class="editorial-section shell system-copy" aria-labelledby="quote-title">
      <p class="eyebrow">Planning a project</p>
      <h2 id="quote-title">What we need for a quotation</h2>
      <ul>${li(['Project location and expected timeline', 'Warehouse dimensions, clear height and column grid', 'Pallet or item dimensions and weights', 'Number of storage positions required', 'Handling equipment in use or planned', 'Floor slab details, if available'])}</ul>
      <p>ProRack reviews the requirement, prepares a layout and structural design in Tekla Structures and RSTAB, manufactures in Hyderabad and installs through SmartFit Solutions. <a class="text-link" href="engineering.html">See how we engineer projects</a>.</p>
    </section>

    <section class="editorial-section shell system-faq" aria-labelledby="faq-title">
      <p class="eyebrow">Questions</p>
      <h2 id="faq-title">${esc(s.name)} FAQs</h2>
${s.faq.map(([q, a]) => `      <details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}
      <p class="system-updated">Last updated <time datetime="${s.updated || UPDATED}">${humanDate(s.updated || UPDATED)}</time> by the ProRack engineering team.</p>
    </section>

    <section class="project-invitation"><div class="shell"><p class="eyebrow">Discuss your ${esc(lower(s.name))} project</p><a href="contact.html?system=${s.id}"><h2>Let's make<br>space work.</h2><span class="invitation-arrow" aria-hidden="true">&#8599;</span></a><div class="invitation-base"><p>Share your layout and load details.<br>Our engineers will recommend a configuration.</p><a href="mailto:sales@prorack.ai">sales@prorack.ai &#8599;</a><a href="tel:+917965851000">+91 79658 51000 &#8599;</a></div></div></section>
  </main>`;
}

for (const s of systems) {
  const url = `${O}/${s.file}`;
  const body = bodyOpen.replace('>', ` style="--page-image:url('/${s.image}')">`);
  const html = `${pageHead(s, url)}${jsonLd(s, url)}${body}${preMain}${main(s)}${postMain}`;
  fs.writeFileSync(s.file, html);
  console.log('wrote', s.file);
}
export { systems };
