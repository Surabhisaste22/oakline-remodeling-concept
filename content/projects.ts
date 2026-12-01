import type { PhotoKey } from "./images";
import type { ServiceSlug } from "./services";

export type ProjectType = "Kitchen" | "Bathroom" | "Whole home" | "Basement" | "Addition";
export const projectTypes: ProjectType[] = ["Kitchen", "Bathroom", "Whole home", "Basement", "Addition"];

export type Project = {
  slug: string;
  title: string;
  type: ProjectType;
  service: ServiceSlug;
  area: string;
  neighborhood: string;
  completed: string;
  tags: string[];
  summary: string;
  cover: PhotoKey;
  before: PhotoKey;
  after: PhotoKey;
  detail: PhotoKey;
  challenge: string[];
  work: { title: string; body: string }[];
  specs: [string, string][];
  timeline: { phase: string; duration: string; note: string }[];
  review: { quote: string; name: string };
  related: [string, string];
};

export const projects: Project[] = [
  {
    slug: "hyde-park-galley-kitchen",
    title: "A 1960s galley kitchen, opened toward the yard",
    type: "Kitchen",
    service: "kitchen-remodeling",
    area: "hyde-park",
    neighborhood: "Hyde Park",
    completed: "March 2026",
    tags: ["Kitchen", "Hyde Park", "Galley layout", "1960s house"],
    summary: "A narrow, dim galley became a bright working kitchen without adding a square foot.",
    cover: "kitchenWhite",
    before: "beforeKitchenOak",
    after: "kitchenWhite",
    detail: "kitchenSink",
    challenge: [
      "The kitchen was a corridor with a single ceiling box light, original wiring on two circuits and a window half hidden behind upper cabinets. With the dishwasher open, nobody could get to the back door.",
      "The homeowners wanted to keep the footprint and the house's modest scale. Moving the sink across the room was off the table because of what it would mean under the floor.",
    ],
    work: [
      { title: "Kept the plumbing wall, rebuilt everything on it", body: "The sink stayed under the window. We moved the dishwasher to its other side so the door no longer blocks the path outside." },
      { title: "Widened the dining opening", body: "A 36-inch doorway became a seven-foot cased opening with a new header, so daylight reaches both rooms." },
      { title: "Cleared the window", body: "We removed the flanking uppers and added a full-height pantry at the far end to recover the storage." },
      { title: "Rewired for how it is used", body: "New dedicated circuits, under-cabinet lighting and outlets placed where the coffee gear actually sits." },
    ],
    specs: [
      ["Kitchen size", "142 sq ft, footprint unchanged"],
      ["Cabinets", "Shaker doors, painted warm white, soft-close drawers"],
      ["Counters", "Honed quartz, square edge"],
      ["Sink and faucet", "33-inch fireclay apron front, aged brass faucet"],
      ["Backsplash", "Hand-glazed ceramic subway tile to the window head"],
      ["Flooring", "White oak, woven into the dining room floor"],
      ["Ventilation", "Range hood ducted through the roof"],
    ],
    timeline: [
      { phase: "Design", duration: "5 weeks", note: "Two layouts, one cabinet revision." },
      { phase: "Permits and ordering", duration: "7 weeks", note: "Cabinets ordered during city review." },
      { phase: "Demolition and rough-in", duration: "2 weeks", note: "Old two-circuit wiring replaced." },
      { phase: "Cabinets, counters and tile", duration: "4 weeks", note: "Counters templated after cabinets were set." },
      { phase: "Punch list", duration: "4 days", note: "Two drawer fronts adjusted, one tile replaced." },
    ],
    review: { quote: "We were sure we needed to bump out the back wall. Oakline showed us on paper why we didn't, and moving the dishwasher alone changed how mornings go.", name: "Dana R." },
    related: ["allandale-walnut-kitchen", "crestview-family-room-addition"],
  },
  {
    slug: "tarrytown-primary-bath",
    title: "A primary bath rebuilt around daylight",
    type: "Bathroom",
    service: "bathroom-remodeling",
    area: "tarrytown",
    neighborhood: "Tarrytown",
    completed: "January 2026",
    tags: ["Bathroom", "Tarrytown", "Walk-in shower", "White oak"],
    summary: "An unused tub made way for a wide, low-threshold shower and an oak vanity with real drawers.",
    cover: "bathWarm",
    before: "beforeBath",
    after: "bathWarm",
    detail: "bathGreen",
    challenge: [
      "The room had a built-in tub no one had used in years, a small shower with a high curb and a vanity with one working drawer. Ceiling paint peeled because the fan vented into the attic.",
      "The couple plan to stay for the long term and wanted the room to be easier to use as they get older, without looking clinical.",
    ],
    work: [
      { title: "Traded the tub for shower width", body: "The shower now spans the back wall with a half-inch threshold and a linear drain." },
      { title: "Fixed the air", body: "A quiet fan on a humidity sensor, ducted through the roof." },
      { title: "Planned for later", body: "Plywood blocking at three locations for future grab bars, recorded in the project folder with photos and dimensions." },
      { title: "Warmed the palette", body: "A rift-cut oak vanity, unlacquered brass and a soft veined porcelain that does not need sealing." },
    ],
    specs: [
      ["Room size", "96 sq ft"],
      ["Vanity", "60-inch rift-cut white oak, five drawers"],
      ["Top", "Quartzite, honed, with a 4-inch splash"],
      ["Shower walls", "Large-format veined porcelain"],
      ["Waterproofing", "Bonded sheet membrane, 24-hour flood test"],
      ["Fixtures", "Unlacquered brass, thermostatic valve"],
      ["Glass", "Single fixed panel, low-iron"],
    ],
    timeline: [
      { phase: "Design", duration: "4 weeks", note: "Samples reviewed in the room at morning and evening." },
      { phase: "Permits and ordering", duration: "5 weeks", note: "Vanity built during review." },
      { phase: "Demolition and rough-in", duration: "2 weeks", note: "Subfloor repaired beside the old tub." },
      { phase: "Waterproofing and tile", duration: "3 weeks", note: "Flood test passed before tile." },
      { phase: "Vanity, glass and punch list", duration: "2 weeks", note: "Glass measured after grout." },
    ],
    review: { quote: "They showed us photos of the blocking behind the walls before tile went up. That's the kind of thing we never would have known to ask for.", name: "Martin and Priya S." },
    related: ["hyde-park-galley-kitchen", "travis-heights-bungalow"],
  },
  {
    slug: "round-rock-basement-den",
    title: "A walk-out basement turned into a den and library",
    type: "Basement",
    service: "basement-finishing",
    area: "round-rock",
    neighborhood: "Round Rock",
    completed: "October 2025",
    tags: ["Basement", "Round Rock", "Media and library", "Sloped lot"],
    summary: "On a sloped lot, storage space under the house became the room the family gathers in at night.",
    cover: "basement",
    before: "beforeBasement",
    after: "basement",
    detail: "media",
    challenge: [
      "The house sits on a slope with a partial walk-out basement that held boxes and a water heater. One corner showed damp staining after heavy rain.",
      "The family wanted a den that could be dark for movies, with books close by and a place for teenagers to be loud.",
    ],
    work: [
      { title: "Solved the water first", body: "Downspouts were extended, the grade corrected along the uphill wall and a perimeter drain added. We waited through two storms before framing." },
      { title: "Leaned into the dark", body: "Deep navy walls and ceiling make the low height recede, with warm lamps and dimmable downlights for contrast." },
      { title: "Built around the services", body: "The water heater moved into a vented closet with a full-width door for service access." },
      { title: "Chose floors that forgive", body: "Waterproof wood-look plank over a leveled slab." },
    ],
    specs: [
      ["Finished area", "540 sq ft"],
      ["Walls", "Framed off masonry, moisture-resistant drywall"],
      ["Flooring", "Waterproof oak-look plank"],
      ["Comfort", "Ductless mini-split plus a standalone dehumidifier"],
      ["Lighting", "Dimmable downlights, lamp circuit on a wall switch"],
      ["Millwork", "Painted brick fireplace surround, open book shelving"],
      ["Safety", "Walk-out exterior door, interconnected alarms"],
    ],
    timeline: [
      { phase: "Assessment and drainage", duration: "4 weeks", note: "Includes waiting for rain to test the fix." },
      { phase: "Design and permits", duration: "8 weeks", note: "Designed while drainage was observed." },
      { phase: "Framing and rough-in", duration: "3 weeks", note: "Water heater relocated." },
      { phase: "Insulation, drywall and paint", duration: "3 weeks", note: "Humidity logged before flooring." },
      { phase: "Floors, trim and punch list", duration: "3 weeks", note: "Shelving installed last." },
    ],
    review: { quote: "Another company wanted to start framing right away. Oakline wouldn't until the corner stayed dry through two storms. I was impatient then and I'm grateful now.", name: "Luis G." },
    related: ["crestview-family-room-addition", "travis-heights-bungalow"],
  },
  {
    slug: "travis-heights-bungalow",
    title: "A Travis Heights bungalow, rewired and reconnected",
    type: "Whole home",
    service: "whole-home-renovation",
    area: "travis-heights",
    neighborhood: "Travis Heights",
    completed: "August 2025",
    tags: ["Whole home", "Travis Heights", "Pier and beam", "1940s bungalow"],
    summary: "New systems, one continuous floor and exposed beams, with the front of the house left true to itself.",
    cover: "livingBeams",
    before: "demolition",
    after: "livingBeams",
    detail: "kitchenWood",
    challenge: [
      "Decades of small additions had left the house with four floor materials, a sagging beam line under the living room and wiring from several eras.",
      "The owners wanted comfort and light, and they did not want the bungalow to feel like a new house wearing an old front.",
    ],
    work: [
      { title: "Leveled from below", body: "Piers were adjusted and damaged beams replaced before any finish work was measured." },
      { title: "Replaced the systems", body: "New panel, rewiring throughout, new supply lines and redesigned ductwork." },
      { title: "Revealed the structure", body: "A lowered ceiling came out, and engineered collar beams were wrapped in fir." },
      { title: "Joined the floors", body: "Original oak was saved in two rooms and matched with new boards elsewhere." },
    ],
    specs: [
      ["Heated area", "1,680 sq ft"],
      ["Foundation", "Pier and beam, releveled"],
      ["Electrical", "New 200-amp service and full rewire"],
      ["Flooring", "Restored and new red oak, site finished"],
      ["Insulation", "Blown attic insulation, air sealing, underfloor repair"],
      ["Windows", "Front originals repaired, rear units replaced"],
      ["Kitchen", "Flat-front oak cabinets, quartz counters"],
    ],
    timeline: [
      { phase: "Investigation and design", duration: "12 weeks", note: "Test openings found three generations of wiring." },
      { phase: "Permits", duration: "9 weeks", note: "Long-lead items ordered in parallel." },
      { phase: "Foundation, demolition and structure", duration: "6 weeks", note: "Leveling completed first." },
      { phase: "Rough-ins and inspections", duration: "5 weeks", note: "Family stayed with relatives." },
      { phase: "Finishes and handover", duration: "11 weeks", note: "Floors finished in two zones." },
    ],
    review: { quote: "The Friday updates kept me sane. When they found a problem under the dining room, I got photos, two options and a price before anyone touched it.", name: "Joanna K." },
    related: ["hyde-park-galley-kitchen", "crestview-family-room-addition"],
  },
  {
    slug: "crestview-family-room-addition",
    title: "A window-wrapped family room behind a Crestview ranch",
    type: "Addition",
    service: "home-additions",
    area: "crestview",
    neighborhood: "Crestview",
    completed: "May 2025",
    tags: ["Addition", "Crestview", "Sunroom", "Mid-century ranch"],
    summary: "A single-story rear addition that gave a ranch house a second place to sit, work and eat.",
    cover: "sunroom",
    before: "framing",
    after: "sunroom",
    detail: "additionExterior",
    challenge: [
      "The original ranch had one living area and a back wall with a single small window facing a good yard. A mature pecan sat close to the obvious footprint.",
      "The addition had to fit within setback and lot cover limits and leave the tree healthy.",
    ],
    work: [
      { title: "Shaped the plan around the tree", body: "The footprint stepped in on one corner, and the foundation near the roots used hand-dug piers." },
      { title: "Wrapped it in glass", body: "Divided-light windows on three sides, with deeper overhangs on the west to cut afternoon heat." },
      { title: "Matched the floor", body: "The slab was formed so new oak meets the original floor with no step." },
      { title: "Conditioned it separately", body: "A mini-split serves the new room, so the original system was not stretched." },
    ],
    specs: [
      ["Added area", "310 sq ft, one story"],
      ["Foundation", "Slab with piers near the root zone"],
      ["Windows", "Low-e divided-light units, white frames"],
      ["Roof", "Tied into existing gable, matching pitch"],
      ["Flooring", "White oak, flush with original floors"],
      ["Comfort", "Dedicated ductless mini-split"],
      ["Exterior", "Painted fiber cement siding"],
    ],
    timeline: [
      { phase: "Feasibility and design", duration: "10 weeks", note: "Survey and tree review first." },
      { phase: "Permits", duration: "10 weeks", note: "One round of review comments." },
      { phase: "Foundation and framing", duration: "6 weeks", note: "Root protection fencing stayed up throughout." },
      { phase: "Roof, windows and rough-ins", duration: "5 weeks", note: "House stayed closed to the new shell." },
      { phase: "Connection and finishes", duration: "6 weeks", note: "Back wall opened in week 22." },
    ],
    review: { quote: "We lived at home the whole time. They didn't open our back wall until the new room was roofed, windowed and locked.", name: "Ben and Carla W." },
    related: ["hyde-park-galley-kitchen", "allandale-walnut-kitchen"],
  },
  {
    slug: "allandale-walnut-kitchen",
    title: "A walnut island kitchen for a family of five",
    type: "Kitchen",
    service: "kitchen-remodeling",
    area: "allandale",
    neighborhood: "Allandale",
    completed: "February 2025",
    tags: ["Kitchen", "Allandale", "Island seating", "Walnut"],
    summary: "A walled-in kitchen became the middle of the house, with four seats and a place for everything small.",
    cover: "kitchenWalnut",
    before: "beforeKitchenWood",
    after: "kitchenWalnut",
    detail: "kitchenNavy",
    challenge: [
      "Heavy cabinets and a bearing wall boxed the kitchen off from the family room. Three children did homework at a table that also held the mixer.",
      "The parents wanted seats facing the cook and storage that would let the counters stay mostly clear.",
    ],
    work: [
      { title: "Replaced the bearing wall with a beam", body: "An engineered beam was recessed into the attic so the ceiling reads as one plane." },
      { title: "Built an island with a job on each side", body: "Prep sink and trash pull-out on the cooking side, four stools and device charging on the other." },
      { title: "Gave small things a home", body: "An appliance garage, a deep drawer for lunch containers and a charging drawer near the door." },
      { title: "Lit it in layers", body: "Two globe pendants, under-cabinet strips and dimmable downlights on separate switches." },
    ],
    specs: [
      ["Kitchen size", "228 sq ft"],
      ["Island", "9 ft, walnut veneer base, quartz top"],
      ["Perimeter cabinets", "Painted shaker with glass-front uppers"],
      ["Backsplash", "Matte white hex tile, full height"],
      ["Range", "36-inch dual fuel with ducted hood"],
      ["Flooring", "Engineered white oak"],
      ["Structure", "Flush engineered beam, two concealed posts"],
    ],
    timeline: [
      { phase: "Design", duration: "6 weeks", note: "Engineer involved from week two." },
      { phase: "Permits and ordering", duration: "8 weeks", note: "Island veneer matched from one lot." },
      { phase: "Demolition and structure", duration: "2 weeks", note: "Beam set and inspected." },
      { phase: "Rough-ins and drywall", duration: "3 weeks", note: "Ceiling patched as one plane." },
      { phase: "Cabinets to punch list", duration: "5 weeks", note: "Hex tile dry-laid before setting." },
    ],
    review: { quote: "All three kids fit at the island with one seat to spare, and I can see them while I cook. The lunch drawer is the unsung hero.", name: "Nadia F." },
    related: ["hyde-park-galley-kitchen", "tarrytown-primary-bath"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const pickProjects = (slugs: readonly string[]) =>
  slugs.map((slug) => {
    const found = getProject(slug);
    if (!found) throw new Error(`Unknown project slug: ${slug}`);
    return found;
  });
