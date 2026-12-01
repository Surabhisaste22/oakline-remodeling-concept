import type { PhotoKey } from "./images";
import type { Faq } from "./faqs";

export type ServiceSlug =
  | "kitchen-remodeling"
  | "bathroom-remodeling"
  | "whole-home-renovation"
  | "basement-finishing"
  | "home-additions"
  | "design-consultation";

type Item = { title: string; body: string };

export type Service = {
  slug: ServiceSlug;
  name: string;
  summary: string;
  photo: PhotoKey;
  heroPhoto: PhotoKey;
  metaDescription: string;
  /** Heading strings mark the italic word with *asterisks*. */
  headings: { included: string; signs: string; process: string; options: string; cost: string };
  intro: string;
  included: Item[];
  signs: string[];
  process: Item[];
  options: Item[];
  costFactors: Item[];
  relatedProjects: [string, string, string];
  faqs: Faq[];
  related: ServiceSlug[];
};

export const services: Service[] = [
  {
    slug: "kitchen-remodeling",
    name: "Kitchen Remodeling",
    summary: "Layouts that fix the traffic jam, cabinets that fit what you own, and light where you actually chop.",
    photo: "kitchenNavy",
    heroPhoto: "kitchenWalnut",
    metaDescription: "Design-build kitchen remodeling in Austin, TX: layout, cabinets, counters, permits and construction managed by one team since 2012.",
    headings: {
      included: "What a kitchen project *includes*",
      signs: "Signs your kitchen needs *rework*",
      process: "How a kitchen comes *together*",
      options: "Materials we *recommend*",
      cost: "What moves the *budget*",
    },
    intro: "Most Austin kitchens we open up were drawn for one cook, a smaller refrigerator and no island. We start with how your household moves through the room, then design the layout, storage and light around it. One team draws it, prices it, permits it and builds it.",
    included: [
      { title: "Measured drawings and layout options", body: "At least two floor plans with elevations, so you compare real alternatives before choosing." },
      { title: "Cabinet and counter design", body: "Drawer-by-drawer storage planning, door samples in your own light and templated counters." },
      { title: "Plumbing, electrical and venting", body: "Moved supply and drain lines, dedicated appliance circuits and a range hood that vents outdoors where the structure allows." },
      { title: "Wall removal and structure", body: "Engineered beams and posts when a wall between kitchen and living space carries load." },
      { title: "Flooring, tile and paint", body: "Floor transitions to adjoining rooms, backsplash layout drawings and finish paint." },
      { title: "Temporary kitchen setup", body: "A station with your refrigerator, a microwave and counter space, planned before demolition." },
    ],
    signs: [
      "Two people cannot pass each other while the oven or dishwasher is open.",
      "Small appliances live on the counter because no cabinet holds them.",
      "Breakers trip when the microwave and toaster run together.",
      "The range hood recirculates, so the house smells of dinner until morning.",
      "Cabinet boxes sag or have swollen from an old leak under the sink.",
      "You cook in your own shadow because the only light is one ceiling fixture.",
    ],
    process: [
      { title: "Cooking interview and measure", body: "We ask what you cook, who shops, where mail lands and what annoys you most. Then we measure and photograph everything." },
      { title: "Layout and selections", body: "We settle the plan first, then cabinets, counters, tile, fixtures and appliances. Appliance specs are locked before cabinets are ordered." },
      { title: "Permit and order", body: "Electrical, plumbing and structural permits are filed while cabinets are in production." },
      { title: "Demolition and rough-in", body: "Walls open, beams go in, and new wiring and pipe are inspected before anything is closed up." },
      { title: "Install and finish", body: "Floors, cabinets, counter templating, tile and fixtures, followed by a room-by-room walkthrough." },
    ],
    options: [
      { title: "Cabinets", body: "Semi-custom boxes suit most layouts. Full custom earns its place in out-of-square older houses or when you want inset doors and furniture-style details." },
      { title: "Counters", body: "Quartz is the low-maintenance choice. Quartzite and granite handle heat better. Marble is beautiful and will etch, which we will show you before you commit." },
      { title: "Flooring", body: "Engineered oak runs well into adjoining rooms. Porcelain tile is the safer pick for homes with big dogs, wet feet or a back door off the kitchen." },
      { title: "Ventilation", body: "Hood size and ducting follow the range. High-output gas ranges may also need a make-up air system, which we check during design." },
    ],
    costFactors: [
      { title: "Moving the sink, range or walls", body: "Keeping plumbing and gas where they are is the biggest single saving. On a slab foundation, moving a drain means cutting concrete." },
      { title: "Cabinet construction", body: "Cabinets are usually the largest line. Door style, wood species, finish and interior hardware all move it." },
      { title: "Appliance tier", body: "Appliances range widely, and panel-ready or built-in models also change the cabinet design." },
      { title: "What is behind the walls", body: "Older houses can hide outdated wiring, galvanized pipe or past repairs. We open test areas early when we can." },
      { title: "Counter material and edges", body: "Slab count, seams, waterfall ends and full-height backsplashes all add fabrication time." },
    ],
    relatedProjects: ["hyde-park-galley-kitchen", "allandale-walnut-kitchen", "travis-heights-bungalow"],
    faqs: [
      { q: "How long will we be without a kitchen?", a: "Plan on 6 to 10 weeks for most kitchen projects once demolition starts. Layout changes, structural work and stone fabrication are what stretch it. We set up a temporary station before we disconnect anything." },
      { q: "Can you open the wall between our kitchen and living room?", a: "Usually, yes. If the wall carries roof or ceiling load, an engineer sizes a beam and posts, and the work is shown on the permit drawings. We also check for wiring, ducts and vents running inside it." },
      { q: "Can we keep our existing cabinets and just update the rest?", a: "If the boxes are solid and the layout works, new doors, paint, counters and lighting can be a sensible project. We will tell you if the boxes are not worth building on." },
      { q: "Do we need to buy appliances before design starts?", a: "No, but we need exact model numbers before cabinets are ordered. We give you a spec list showing which dimensions matter." },
      { q: "Do you handle the inspections?", a: "Yes. We schedule rough and final inspections, meet the inspector on site and keep the signed records in your project folder." },
    ],
    related: ["whole-home-renovation", "design-consultation", "bathroom-remodeling"],
  },
  {
    slug: "bathroom-remodeling",
    name: "Bathroom Remodeling",
    summary: "Showers that are waterproofed properly, storage you can reach and ventilation that clears the mirror.",
    photo: "bathSand",
    heroPhoto: "bathTravertine",
    metaDescription: "Bathroom remodeling in Austin, TX: primary suites, hall baths and walk-in showers, with careful waterproofing and one team from drawing to walkthrough.",
    headings: {
      included: "What a bathroom project *includes*",
      signs: "Signs a bathroom is *failing*",
      process: "How a bathroom gets *built*",
      options: "Surfaces that handle *water*",
      cost: "What moves the *budget*",
    },
    intro: "A bathroom is a small room with the most ways to fail. We spend our care on the parts you will never see: slope, waterproofing, blocking for grab bars and a fan that moves real air. The tile gets the same attention.",
    included: [
      { title: "Layout and fixture plan", body: "Clearances, door swings, vanity heights and shower entry drawn to scale before anything is ordered." },
      { title: "Waterproofing system", body: "A bonded membrane on shower walls, floor and niches, flood-tested before tile goes on." },
      { title: "Plumbing and valves", body: "New shower valves, supply lines where needed and drain placement matched to the tile layout." },
      { title: "Ventilation and electrical", body: "A ducted exhaust fan, protected outlets, vanity lighting at face height and optional floor heat." },
      { title: "Tile, vanity and glass", body: "Tile layout drawings, vanity and top installation, and glass measured after the tile is set." },
      { title: "Blocking for later", body: "Solid backing inside the walls so grab bars can be added any time without opening tile." },
    ],
    signs: [
      "Grout stays dark or the caulk line keeps growing mildew after cleaning.",
      "The floor flexes near the tub or toilet.",
      "Paint peels on the ceiling or on the wall behind the shower.",
      "The mirror stays fogged long after the fan has run.",
      "Stepping over the tub edge is getting harder for someone in the house.",
      "Two people share one sink and one drawer every weekday morning.",
    ],
    process: [
      { title: "Measure and moisture check", body: "We look for soft subfloor, check the fan duct and ask who uses the room and when." },
      { title: "Design and selections", body: "Layout first, then tile, vanity, fixtures, glass and lighting, with samples laid side by side." },
      { title: "Demolition and rough-in", body: "We strip to studs in wet areas, repair framing or subfloor and rough in plumbing and electrical." },
      { title: "Waterproof and flood test", body: "The membrane goes on and the shower pan holds water overnight before any tile is set." },
      { title: "Tile, fit and finish", body: "Tile and grout, then vanity, fixtures, glass and the final walkthrough." },
    ],
    options: [
      { title: "Wall tile", body: "Porcelain is dense and forgiving. Handmade-look ceramic adds texture on walls. Natural stone needs sealing and a different cleaner." },
      { title: "Shower floors", body: "Small mosaic or textured tile gives grip and follows the slope. Large tiles work with a linear drain on a single plane." },
      { title: "Entry style", body: "Curbless showers are easiest to step into and look calm. They need the floor recessed or built up, which is simpler to plan on a raised foundation than on a slab." },
      { title: "Vanities", body: "Furniture-style wood vanities add warmth. Wall-hung ones free floor space in narrow hall baths." },
    ],
    costFactors: [
      { title: "Moving drains", body: "Relocating a toilet or shower drain on a slab means cutting and patching concrete." },
      { title: "Tile size and pattern", body: "Herringbone, stacked mosaics and stone slabs take more layout and labor than a simple running bond." },
      { title: "Glass", body: "Frameless, notched or steam-tight enclosures are custom pieces." },
      { title: "Hidden water damage", body: "Rotted subfloor or framing around old tubs and toilets is common. We price the repair when we see it and get your approval first." },
      { title: "Curbless entry and floor heat", body: "Both add floor preparation, and floor heat usually adds a dedicated circuit." },
    ],
    relatedProjects: ["tarrytown-primary-bath", "travis-heights-bungalow", "crestview-family-room-addition"],
    faqs: [
      { q: "How long does a bathroom remodel take?", a: "A hall bath is typically 3 to 5 weeks on site. A primary bath with a layout change is more often 6 to 9 weeks. Custom glass adds time after tile because it is measured only once the walls are finished." },
      { q: "We only have one full bathroom. What do we do?", a: "We plan the sequence so the toilet is out for as short a time as possible, and we talk honestly about the days when you will need another option for showers." },
      { q: "Is a curbless shower possible in our house?", a: "Often. It depends on your foundation, floor joists and drain depth. We check during the consultation and design visit before drawing it." },
      { q: "Should we keep a bathtub?", a: "If it is the only tub in the house, many families and future buyers will want it. If you have another, a larger shower is often the better use of the space." },
      { q: "How do you protect the rest of the house?", a: "Plastic zipper walls at the work area, floor protection along the route and an air scrubber during demolition and cutting." },
    ],
    related: ["kitchen-remodeling", "whole-home-renovation", "design-consultation"],
  },
  {
    slug: "whole-home-renovation",
    name: "Whole-Home Renovation",
    summary: "One plan for the whole house, so floors, trim, wiring and light agree from room to room.",
    photo: "livingBeams",
    heroPhoto: "livingDining",
    metaDescription: "Whole-home renovation in Austin, TX for bungalows, ranch houses and newer homes: one design, one schedule and one accountable project lead.",
    headings: {
      included: "What the full scope *includes*",
      signs: "Signs it is time to do it *together*",
      process: "How a whole house is *sequenced*",
      options: "Decisions that shape the *house*",
      cost: "What moves the *budget*",
    },
    intro: "Remodeling room by room can leave a house with three floor materials and a panel that was never upgraded. A whole-home plan settles layout, systems and finishes once, then builds in an order that avoids doing anything twice.",
    included: [
      { title: "As-built drawings", body: "A measured record of the existing house, which every later decision is checked against." },
      { title: "Full layout design", body: "Room relationships, circulation, storage and natural light planned together." },
      { title: "Systems assessment", body: "Electrical panel, wiring, plumbing, HVAC and insulation reviewed before finishes are chosen." },
      { title: "One finish schedule", body: "Floors, doors, trim, hardware and paint selected as a set." },
      { title: "Permits and engineering", body: "Structural engineering where walls move, and one coordinated permit set." },
      { title: "Phasing plan", body: "A written sequence showing whether you can live at home, and when." },
    ],
    signs: [
      "You have three or more rooms on the list and they touch each other.",
      "The electrical panel is full, original or undersized for what you plug in.",
      "Rooms are closed off from each other and from the backyard.",
      "Floors change material at nearly every doorway.",
      "Some rooms are never comfortable, whatever the thermostat says.",
      "You just bought an older house and would rather do the disruptive work before moving in.",
    ],
    process: [
      { title: "House walk and priorities", body: "We list what must change, what would be nice and what you want left alone, such as original floors or trim." },
      { title: "Investigation", body: "We open small areas, check the foundation and attic, and bring in trades to review systems." },
      { title: "Design in layers", body: "Layout, then systems, then finishes. Each layer is priced before the next begins." },
      { title: "Phased construction", body: "Demolition, structure, rough-ins, inspections, insulation and drywall, then finishes by zone." },
      { title: "Walkthrough and handover", body: "A full punch list, system labels, and a binder of finishes and manuals." },
    ],
    options: [
      { title: "Keep or replace floors", body: "Original oak or pine can often be patched and refinished. We test an area before you decide." },
      { title: "Open plan or defined rooms", body: "Opening everything is not always right. Cased openings and half walls keep light moving while giving furniture a place to go." },
      { title: "Windows", body: "Repairing original wood windows can suit a bungalow. Replacements improve comfort. Historic review may limit exterior changes." },
      { title: "Comfort upgrades", body: "Attic insulation, air sealing and right-sized equipment matter more in an Austin summer than most visible finishes." },
    ],
    costFactors: [
      { title: "Condition of existing systems", body: "Rewiring, repiping and new ductwork are significant and often invisible when finished." },
      { title: "Structural change", body: "Removing bearing walls, vaulting ceilings or correcting past alterations requires engineering and more framing." },
      { title: "Foundation", body: "Pier-and-beam houses may need leveling before new tile and cabinets go in." },
      { title: "Occupied or vacant", body: "Building around a family adds protection, temporary connections and extra steps in the schedule." },
      { title: "Finish level", body: "A consistent mid-range specification often looks better than a few expensive items among compromises." },
    ],
    relatedProjects: ["travis-heights-bungalow", "hyde-park-galley-kitchen", "crestview-family-room-addition"],
    faqs: [
      { q: "Can we live in the house during a whole-home renovation?", a: "Sometimes, if the work can be split into zones and you keep one bathroom and a kitchen station. When water, power or most floors will be out, we recommend moving out for that stretch and tell you which weeks." },
      { q: "How long does a whole-home renovation take?", a: "Most take 4 to 7 months of construction, after 2 to 4 months of design and permitting. Size, structural work and permit review drive the difference." },
      { q: "Can we phase the work over a few years?", a: "Yes. We design the whole house first, then divide construction so early phases do not need to be torn out later. Phasing usually costs more in total because setup and protection happen more than once." },
      { q: "Do you work with architects?", a: "Yes. We handle many renovations in-house and also build from an architect's drawings, ideally joining during design so pricing keeps pace." },
      { q: "How are decisions tracked?", a: "A shared selections schedule with due dates tied to the build calendar, so you know what we need from you and when." },
    ],
    related: ["home-additions", "kitchen-remodeling", "design-consultation"],
  },
  {
    slug: "basement-finishing",
    name: "Basement Finishing",
    summary: "For the Central Texas homes that have one: dry it first, then turn it into a room you use.",
    photo: "basement",
    heroPhoto: "media",
    metaDescription: "Basement finishing in Austin and Round Rock, TX: moisture control, egress, comfort and finished rooms for hillside and walk-out basements.",
    headings: {
      included: "What a finished basement *includes*",
      signs: "Signs the space is ready to *use*",
      process: "How we finish below *grade*",
      options: "Choices that suit a *basement*",
      cost: "What moves the *budget*",
    },
    intro: "Basements are uncommon in Central Texas, where rock and expansive clay favor slabs. Hillside and walk-out homes sometimes have one, and it is often the coolest, quietest space in the house. We make sure water is dealt with before a single stud goes up.",
    included: [
      { title: "Moisture assessment", body: "Checks of walls, floor, drainage and grading outside, with repairs scoped before finishing work." },
      { title: "Framing and insulation", body: "Walls held off the masonry, moisture-tolerant materials and insulation suited to below-grade space." },
      { title: "Egress and safety", body: "Egress openings for any sleeping room, plus smoke and carbon monoxide alarms and compliant stairs." },
      { title: "Heating, cooling and dehumidifying", body: "A plan for conditioned air so the space stays dry in humid months." },
      { title: "Lighting and power", body: "Layered lighting that makes up for small windows, plus circuits for media or work use." },
      { title: "Finishes", body: "Water-tolerant flooring, drywall, trim, built-ins and optional bath or wet bar." },
    ],
    signs: [
      "The space is used only for boxes and a spare refrigerator.",
      "You need a den, office or guest room and would rather not add on.",
      "Walls and floor have stayed dry through heavy spring rains.",
      "There is a window or exterior door, or room to create one.",
      "Ceiling height leaves room for finishes under ducts and beams.",
      "Noise from a media room or playroom needs somewhere to go.",
    ],
    process: [
      { title: "Water and structure first", body: "We inspect after rain when possible and check drainage, cracks and ceiling clearances." },
      { title: "Use plan", body: "We lay out zones for the way you will use the room, keeping access to shutoffs, panels and cleanouts." },
      { title: "Permit and prepare", body: "Drawings are filed, and any waterproofing or drainage work is completed and observed." },
      { title: "Build", body: "Framing, rough-ins, inspections, insulation, drywall and finishes." },
      { title: "Handover", body: "A walkthrough plus guidance on humidity settings and what to watch in the first rainy season." },
    ],
    options: [
      { title: "Flooring", body: "Porcelain tile and waterproof plank tolerate a spill or a damp week better than solid wood." },
      { title: "Ceilings", body: "Drywall looks like the rest of the house. Access panels or painted open joists keep services reachable." },
      { title: "Lighting", body: "Recessed lights plus wall lamps and lamp outlets keep a low room from feeling flat." },
      { title: "Bathrooms", body: "A below-grade bath may need an ejector pump, which affects layout and maintenance." },
    ],
    costFactors: [
      { title: "Water management", body: "Exterior drainage or interior systems can be a large part of the project, and they are not optional when needed." },
      { title: "Egress", body: "Cutting a new window or door through a masonry wall involves excavation and structural work." },
      { title: "Adding a bathroom or bar", body: "Plumbing below the sewer line adds equipment and slab work." },
      { title: "Ceiling obstructions", body: "Rerouting ducts and pipes to gain height takes labor from several trades." },
      { title: "Heating and cooling", body: "Your existing system may not have capacity for the added space." },
    ],
    relatedProjects: ["round-rock-basement-den", "travis-heights-bungalow", "crestview-family-room-addition"],
    faqs: [
      { q: "Are basements really practical around Austin?", a: "Some are. Most homes here sit on slabs, but sloped lots can have walk-out or partial basements. The deciding question is whether water can be reliably kept out, and we answer that before designing finishes." },
      { q: "Can a basement room count as a bedroom?", a: "It needs to meet code for emergency escape openings, ceiling height and alarms, among other things. We design to the current rules in your city and confirm them during permitting." },
      { q: "What if we have had water down there before?", a: "Then we find the cause first. Grading, gutters and drainage fixes may be enough, or you may need a waterproofing specialist. We will not finish over an unresolved leak." },
      { q: "How long does it take?", a: "Usually 8 to 12 weeks of construction once any drainage work is complete." },
      { q: "Do we need a permit to finish a basement?", a: "In most cases, yes, particularly when adding electrical, plumbing or a sleeping room. We prepare and file the application." },
    ],
    related: ["whole-home-renovation", "home-additions", "design-consultation"],
  },
  {
    slug: "home-additions",
    name: "Home Additions",
    summary: "More room that looks like it was always there, planned around setbacks, trees and rooflines.",
    photo: "sunroom",
    heroPhoto: "sunroom",
    metaDescription: "Home additions in Austin, TX: family rooms, primary suites and second-story space designed around zoning, protected trees and your existing roofline.",
    headings: {
      included: "What an addition *includes*",
      signs: "Signs you need more *room*",
      process: "How an addition takes *shape*",
      options: "Ways to add *space*",
      cost: "What moves the *budget*",
    },
    intro: "In Austin, what you can add is shaped by your lot before your wish list: setbacks, impervious cover, height limits and protected trees. We check those first, then design new space that matches the house in roofline, windows and floor height.",
    included: [
      { title: "Lot and zoning review", body: "Setbacks, cover limits, easements, tree rules and any neighborhood or historic overlays." },
      { title: "Architectural and structural drawings", body: "Plans, elevations and engineered foundation and framing." },
      { title: "Foundation and shell", body: "Foundation matched to your soil and existing structure, then framing, roof, windows and weatherproofing." },
      { title: "Tying in", body: "Matched floor heights, trim and exterior finishes where new meets old." },
      { title: "Systems extension", body: "Electrical capacity, plumbing and a heating and cooling plan sized for the added area." },
      { title: "Site care", body: "Tree root protection, drainage planning and a tidy, fenced work area." },
    ],
    signs: [
      "You like the neighborhood and the schools and do not want to move.",
      "The dining table doubles as a desk and homework station.",
      "A parent or older child needs a real room, not a converted corner.",
      "The primary bedroom has no space for a closet or a bathroom of its own.",
      "The house turns its back on a yard you would use more if you could see it.",
      "You have already reworked the existing layout and the square footage is simply short.",
    ],
    process: [
      { title: "Feasibility", body: "We review your survey, zoning and trees and tell you what is buildable before you pay for full drawings." },
      { title: "Design", body: "Massing and plan options, then elevations, windows and interior selections." },
      { title: "Engineering and permits", body: "Structural drawings, energy compliance and city review, which can run several rounds." },
      { title: "Build the shell", body: "Foundation, framing and roof go up while the existing house stays closed for as long as practical." },
      { title: "Connect and finish", body: "We open into the old house late in the schedule, then finish both sides together." },
    ],
    options: [
      { title: "Build out", body: "A rear addition is usually the simplest structurally but uses yard and counts against lot cover limits." },
      { title: "Build up", body: "A second story preserves the yard. The existing foundation and walls must be verified to carry it, and you will likely need to move out for part of the work." },
      { title: "Convert", body: "Enclosing a porch or converting a garage reuses structure, though floors, insulation and parking rules need attention." },
      { title: "Exterior match", body: "Matching siding, brick or stone exactly is not always possible. A deliberate change of material can look better than a near miss." },
    ],
    costFactors: [
      { title: "Foundation and soil", body: "Expansive clay and slopes call for engineered solutions, sometimes piers." },
      { title: "One story or two", body: "Second stories add structural upgrades, stairs and temporary weather protection." },
      { title: "Wet rooms", body: "Adding a bathroom or kitchen costs more per square foot than adding a bedroom or den." },
      { title: "Utility capacity", body: "Panel, water, sewer or HVAC upgrades may be triggered by the added area." },
      { title: "Site limits", body: "Tight access and tree protection affect how materials and equipment reach the work." },
    ],
    relatedProjects: ["crestview-family-room-addition", "travis-heights-bungalow", "round-rock-basement-den"],
    faqs: [
      { q: "How do we know if our lot can take an addition?", a: "We start with your survey and check setbacks, impervious cover, building cover, height limits, easements and protected trees. If you do not have a recent survey, we will tell you when one is needed." },
      { q: "Will a big oak in the yard stop the project?", a: "Not necessarily. Austin protects larger trees, and building near their roots may need a tree review and a different foundation approach. We plan around the tree from the first sketch." },
      { q: "How long does an addition take?", a: "Expect 3 to 6 months of design and permitting, then 4 to 8 months of construction for most projects." },
      { q: "Can we stay home during construction?", a: "For many ground-level additions, yes. We keep the existing house closed until late in the build. Second-story additions usually require moving out for part of it." },
      { q: "Will our HOA need to approve it?", a: "If you have an HOA, likely yes. We prepare the drawings and material information for your submittal, and we schedule around its review calendar." },
    ],
    related: ["whole-home-renovation", "design-consultation", "basement-finishing"],
  },
  {
    slug: "design-consultation",
    name: "Design Consultation",
    summary: "A paid, focused design study for people who want a plan and a realistic scope before committing.",
    photo: "blueprints",
    heroPhoto: "blueprints",
    metaDescription: "Remodeling design consultation in Austin, TX: feasibility, layout options and a scope you can plan around before committing to construction.",
    headings: {
      included: "What the study *includes*",
      signs: "Signs you should start with *design*",
      process: "How the study *works*",
      options: "Levels of *design*",
      cost: "What shapes the *fee*",
    },
    intro: "The first visit with us is free. A design consultation goes further: a measured study of your space, layout options on paper and a written account of what each would involve. You can build with us afterward, or take the drawings and think.",
    included: [
      { title: "Measured existing plan", body: "An accurate drawing of the rooms in scope." },
      { title: "Two or three layout options", body: "Different answers to the same problem, with the trade-offs written beside each." },
      { title: "Feasibility notes", body: "Early flags on structure, plumbing moves, permits, zoning and historic review." },
      { title: "Materials direction", body: "A short palette of finishes with notes on care and lead times." },
      { title: "Budget drivers", body: "A plain list of what will push cost up or down in each option." },
      { title: "Review meeting", body: "A working session to mark up the drawings and choose a direction." },
    ],
    signs: [
      "You know something is wrong with the space but not what the fix should be.",
      "You are choosing between remodeling, adding on and moving.",
      "Two people in the house picture two different projects.",
      "You are about to buy a house and want to know what it could become.",
      "Past estimates varied widely because each assumed a different scope.",
      "You plan to build next year and want decisions made without pressure.",
    ],
    process: [
      { title: "Goals conversation", body: "You tell us what is not working, what you have tried and what you want to protect." },
      { title: "Measure and investigate", body: "We draw the existing space and note constraints." },
      { title: "Options", body: "We develop layouts and write up the trade-offs." },
      { title: "Working review", body: "We mark up the plans together and narrow to one direction." },
      { title: "Summary package", body: "You receive the drawings, notes and recommended next steps." },
    ],
    options: [
      { title: "Single room", body: "One kitchen or bath, focused on layout and storage." },
      { title: "Connected spaces", body: "Kitchen, dining and living areas studied together, including walls between them." },
      { title: "Whole house or addition", body: "A wider study with lot and zoning review." },
      { title: "Pre-purchase walk", body: "A visit to a house you are considering, with notes on likely scope. This does not replace a licensed home inspection." },
    ],
    costFactors: [
      { title: "Size of the study", body: "More rooms mean more measuring, drawing and review." },
      { title: "Existing drawings", body: "Accurate plans from a previous project can reduce measuring time." },
      { title: "Zoning research", body: "Additions and historic properties need more homework." },
      { title: "Level of detail", body: "Concept layouts take less time than elevations and a selections schedule." },
    ],
    relatedProjects: ["hyde-park-galley-kitchen", "crestview-family-room-addition", "tarrytown-primary-bath"],
    faqs: [
      { q: "How is this different from the free consultation?", a: "The free visit is a conversation and a first read on feasibility. The design consultation produces measured drawings, layout options and written notes." },
      { q: "Is the fee credited if we build with you?", a: "We confirm the fee and how it is applied in writing before the study starts, so there are no surprises either way." },
      { q: "Do we own the drawings?", a: "You receive a copy of the study package to keep. The written agreement spells out how it can be used." },
      { q: "How long does it take?", a: "Most single-room studies take 3 to 4 weeks. Larger studies take 6 weeks or more." },
      { q: "Should we gather anything first?", a: "A property survey if you have one, any old plans, a few photos of rooms you like and an honest list of daily annoyances." },
    ],
    related: ["kitchen-remodeling", "whole-home-renovation", "home-additions"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
